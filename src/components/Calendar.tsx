import { useState, type CSSProperties } from 'react'
import { addDays, addMonths, monday, parse, time } from '../dates'
import { cap, fill, useI18n } from '../i18n'
import { DATA, useDemo, type Entry } from '../store'

type View = 'day' | 'week' | 'month'
const VIEWS: View[] = ['day', 'week', 'month']
const FIRST_HOUR = 8
const LAST_HOUR = 21
const HOURS = Array.from({ length: LAST_HOUR - FIRST_HOUR }, (_, i) => FIRST_HOUR + i)
const top = (hour: number) => `calc(var(--h) * ${hour - FIRST_HOUR} + 1px)`

/** `picked` : tâche en attente d'un créneau. */
export default function Calendar({ picked, message, onPlanned }: { picked: string | null; message: string; onPlanned: (id: string, date: string, hour: number) => void }) {
  const { ui, name, date: fmt } = useI18n()
  const { entriesOn, tasks } = useDemo()
  const t = ui.home
  const timeView = (): View => (window.innerWidth < 700 ? 'day' : 'week')
  const [chosenView, setView] = useState<View>(timeView)
  const [day, setDay] = useState(DATA.today)
  // On ne peut pas choisir une heure dans la vue mois.
  const view = picked && chosenView === 'month' ? timeView() : chosenView
  const start = monday(day)
  const label = (e: Entry) => name(e.kind === 'task' ? 'tasks' : 'events', e.id)
  const move = (dir: number) => setDay(view === 'month' ? addMonths(day, dir) : addDays(day, dir * (view === 'day' ? 1 : 7)))

  const heading =
    view === 'month' ? fmt(day, { month: 'long', year: 'numeric' })
    : view === 'day' ? fmt(day, { weekday: 'long', day: 'numeric', month: 'long' })
    : `${fmt(start, { day: 'numeric', month: 'short' })} – ${fmt(addDays(start, 6), { day: 'numeric', month: 'short', year: 'numeric' })}`

  const length = tasks.find(x => x.id === picked)?.length ?? 0
  const freeHours = (entries: Entry[]) =>
    picked ? HOURS.filter(h => h + length <= LAST_HOUR && !entries.some(e => h < e.hour + e.length && h + length > e.hour)) : []

  function hoursGrid() {
    const days = view === 'day' ? [day] : Array.from({ length: 7 }, (_, i) => addDays(start, i))
    return (
      <div className={`cal ${view}`} style={{ '--n': days.length } as CSSProperties}>
        <div />
        {days.map(d => <div key={d} className={d === DATA.today ? 'dh now' : 'dh'}><span>{fmt(d, { weekday: 'short', day: 'numeric' })}</span></div>)}
        <div className="hrs">{HOURS.map(h => <span key={h} style={{ top: top(h) }}>{time(h)}</span>)}</div>
        {days.map(d => {
          const entries = entriesOn(d)
          return (
            <div key={d} className="col">
              {entries.map(e => (
                <div key={e.kind + e.id} className={`ev ${e.kind}${e.done ? ' done' : ''}`} title={`${label(e)}, ${time(e.hour)}`} style={{ top: top(e.hour), height: `calc(var(--h) * ${e.length} - 3px)` }}>{label(e)}</div>
              ))}
              {picked && freeHours(entries).map(h => (
                <button key={h} type="button" className="slot" style={{ top: top(h) }} aria-label={fill(t.slot, { date: fmt(d, { weekday: 'long', day: 'numeric' }), time: time(h) })} onClick={() => onPlanned(picked, d, h)} />
              ))}
            </div>
          )
        })}
      </div>
    )
  }

  function monthGrid() {
    const month = parse(day).getMonth()
    const first = monday(addMonths(day, 0))
    const last = addDays(monday(addDays(addMonths(day, 1), -1)), 6)
    const days: string[] = []
    for (let d = first; d <= last; d = addDays(d, 1)) days.push(d)
    return (
      <div className="month">
        {days.slice(0, 7).map(d => <div key={d} className="dh">{fmt(d, { weekday: 'short' })}</div>)}
        {days.map(d => {
          const entries = entriesOn(d)
          return (
            <button key={d} type="button" className={`cell${parse(d).getMonth() !== month ? ' out' : ''}${d === DATA.today ? ' now' : ''}`} aria-label={fill(t.items, { date: fmt(d, { day: 'numeric', month: 'long' }), n: entries.length })} onClick={() => { setDay(d); setView('day') }}>
              <b>{parse(d).getDate()}</b>
              {entries.slice(0, 3).map(e => <u key={e.kind + e.id} className={e.kind}>{label(e)}</u>)}
            </button>
          )
        })}
      </div>
    )
  }

  return (
    <div className="main">
      <div className="bar">
        <h2>{cap(heading)}</h2>
        <button type="button" className="arr" aria-label={t.prev} onClick={() => move(-1)}><svg viewBox="0 0 18 18"><path d="M11 3 5 9l6 6" /></svg></button>
        <button type="button" className="arr" aria-label={t.next} onClick={() => move(1)}><svg viewBox="0 0 18 18"><path d="m7 3 6 6-6 6" /></svg></button>
        <div className="seg" role="group" aria-label={t.view}>
          {VIEWS.map(v => <button key={v} type="button" data-view={v} aria-pressed={v === view} disabled={v === 'month' && !!picked} onClick={() => setView(v)}>{t[v]}</button>)}
        </div>
      </div>
      <p className="hint" aria-live="polite">{message}</p>
      <div className="scroll">{view === 'month' ? monthGrid() : hoursGrid()}</div>
    </div>
  )
}
