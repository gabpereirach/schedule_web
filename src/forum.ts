import { toIso } from './dates'
import { useI18n } from './i18n'
import { useStored } from './storage'

export const CATEGORIES = ['help', 'ideas', 'tips'] as const
export type Category = (typeof CATEGORIES)[number]
export interface Reply { author: string; date: string; body: string }
export interface Topic extends Reply { id: string; category: Category; title: string; replies: Reply[] }
/** Messages écrits par le visiteur : ses discussions, et ses réponses par discussion. */
interface Mine { topics: Topic[]; replies: Record<string, Reply[]> }

/**
 * Point d'entrée unique du forum : exemples du JSON + messages gardés dans le navigateur.
 * Pour un vrai forum, remplacer le contenu de ce hook par des appels à une API.
 */
export function useForum() {
  const { demo } = useI18n()
  const [mine, setMine] = useStored<Mine>('rek-forum', { topics: [], replies: {} }, v => {
    const m = v as Mine | null
    return !!m && Array.isArray(m.topics) && !!m.replies && typeof m.replies === 'object'
  })
  const topics = [...mine.topics, ...(demo.threads as Topic[])].map(t => ({ ...t, replies: [...t.replies, ...(mine.replies[t.id] ?? [])] }))
  const today = () => toIso(new Date())
  return {
    topics,
    addTopic: (t: Pick<Topic, 'author' | 'title' | 'body' | 'category'>) => {
      const id = `t${Date.now()}`
      setMine(m => ({ ...m, topics: [{ ...t, id, date: today(), replies: [] }, ...m.topics] }))
    },
    addReply: (id: string, author: string, body: string) =>
      setMine(m => ({ ...m, replies: { ...m.replies, [id]: [...(m.replies[id] ?? []), { author, body, date: today() }] } })),
  }
}
