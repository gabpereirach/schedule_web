import { createContext, useContext, type ReactNode } from 'react'
import raw from './data/demo.json'
import { addDays, diffDays } from './dates'
import { useStored } from './storage'

export type Status = 'todo' | 'doing' | 'done'
export type ModuleId = 'sport' | 'notes'
export interface Project { id: string; start: string; end: string; delay: number }
export interface Task { id: string; project: string; status: Status; date: string | null; hour: number | null; length: number }
export interface AgendaEvent { id: string; kind: 'event' | 'sport'; date: string; hour: number; length: number; weekly: boolean }
export interface GradeNode { id: string; children?: GradeNode[]; grades?: { id: string; value: number }[] }
interface DemoData {
  today: string
  timeline: { start: string; end: string }
  projects: Project[]
  tasks: Task[]
  events: AgendaEvent[]
  grades: GradeNode
}
export const DATA = raw as DemoData
export const STATUSES: Status[] = ['todo', 'doing', 'done']
export const WORKOUTS = DATA.events.filter(e => e.kind === 'sport')
const countGrades = (n: GradeNode): number =>
  (n.grades?.length ?? 0) + (n.children ?? []).reduce((sum, c) => sum + countGrades(c), 0)
export const GRADE_COUNT = countGrades(DATA.grades)

interface DemoState { tasks: Task[]; projects: Project[]; modules: Record<ModuleId, boolean> }
const INITIAL: DemoState = { tasks: DATA.tasks, projects: DATA.projects, modules: { sport: true, notes: true } }
const sameIds = (a: unknown, b: { id: string }[]) =>
  Array.isArray(a) && a.length === b.length && b.every((x, i) => a[i]?.id === x.id)
// Un état enregistré avec d'autres données de démo est ignoré.
const isState = (v: unknown) => {
  const s = v as DemoState | null
  return !!s && sameIds(s.tasks, DATA.tasks) && sameIds(s.projects, DATA.projects) && typeof s.modules?.sport === 'boolean' && typeof s.modules.notes === 'boolean'
}

export interface Entry { id: string; kind: 'event' | 'sport' | 'task'; hour: number; length: number; done: boolean }

function useValue() {
  const [state, setState] = useStored('rek-demo', INITIAL, isState)
  const patchTask = (id: string, patch: (t: Task) => Partial<Task>) =>
    setState(s => ({ ...s, tasks: s.tasks.map(t => (t.id === id ? { ...t, ...patch(t) } : t)) }))
  const setDelay = (id: string, delay: (old: number) => number) =>
    setState(s => ({ ...s, projects: s.projects.map(p => (p.id === id ? { ...p, delay: delay(p.delay) } : p)) }))
  return {
    ...state,
    plan: (id: string, date: string, hour: number) => patchTask(id, () => ({ date, hour })),
    advance: (id: string) => patchTask(id, t => ({ status: STATUSES[(STATUSES.indexOf(t.status) + 1) % 3] })),
    postpone: (id: string) => setDelay(id, d => d + 7),
    cancelDelay: (id: string) => setDelay(id, () => 0),
    canPostpone: (p: Project) => addDays(p.end, p.delay + 7) <= DATA.timeline.end,
    toggle: (id: ModuleId) => setState(s => ({ ...s, modules: { ...s.modules, [id]: !s.modules[id] } })),
    /** Faux seulement pour la page d'un module masqué. */
    isShown: (page: string) => !(page in state.modules) || state.modules[page as ModuleId],
    reset: () => setState(INITIAL),
    /** Tout ce que l'agenda affiche pour un jour, trié par heure. */
    entriesOn: (date: string): Entry[] => [
      ...DATA.events
        .filter(e => {
          const gap = diffDays(e.date, date)
          const shown = gap === 0 || (e.weekly && date >= DATA.timeline.start && gap % 7 === 0)
          return shown && (state.modules.sport || e.kind !== 'sport')
        })
        .map(e => ({ id: e.id, kind: e.kind, hour: e.hour, length: e.length, done: false })),
      ...state.tasks.flatMap(t =>
        t.date === date && t.hour !== null
          ? [{ id: t.id, kind: 'task' as const, hour: t.hour, length: t.length, done: t.status === 'done' }]
          : [],
      ),
    ].sort((a, b) => a.hour - b.hour),
  }
}

const Ctx = createContext<ReturnType<typeof useValue> | null>(null)
export const DemoProvider = ({ children }: { children: ReactNode }) => <Ctx value={useValue()}>{children}</Ctx>
export function useDemo() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useDemo doit être utilisé dans DemoProvider')
  return v
}
