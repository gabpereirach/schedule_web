import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import Page from '../components/Page'
import { CATEGORIES, useForum, type Category } from '../forum'
import { fill, useI18n } from '../i18n'
import { ROUTES } from '../routes'

export default function Forum() {
  const { ui, date } = useI18n()
  const { topics, addTopic } = useForum()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<Category | null>(null)
  const t = ui.forum
  const q = query.trim().toLowerCase()
  const list = topics.filter(x => (!category || x.category === category) && `${x.title} ${x.body}`.toLowerCase().includes(q))

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const get = (k: string) => String(f.get(k) ?? '').trim()
    if (!get('author') || !get('title') || !get('body')) return
    addTopic({ author: get('author'), title: get('title'), body: get('body'), category: get('category') as Category })
    e.currentTarget.reset()
    setQuery('')
    setCategory(null)
  }

  return (
    <Page tone="plain" title={t.title} intro={t.intro}>
      <p className="notice">{t.notice}</p>
      <div className="split">
        <section>
          <input id="forum-search" type="search" aria-label={t.search} placeholder={t.search} value={query} onChange={e => setQuery(e.target.value)} />
          <div className="pills" role="group" aria-label={t.category}>
            {[null, ...CATEGORIES].map(c => <button key={c ?? 'all'} type="button" className="pill line" aria-pressed={category === c} onClick={() => setCategory(c)}>{c ? t[c] : t.all}</button>)}
          </div>
          <ul className="topics">
            {list.map(x => (
              <li key={x.id}>
                <Link to={`${ROUTES.forum}/${x.id}`}>{x.title}</Link>
                <span>{t[x.category]} · {x.author} · {date(x.date, { day: 'numeric', month: 'short', year: 'numeric' })} · {fill(t.replies, { n: x.replies.length })}</span>
              </li>
            ))}
          </ul>
          {!list.length && <p>{t.none}</p>}
        </section>
        <form className="panel" onSubmit={submit}>
          <h2>{t.new}</h2>
          <label>{t.name}<input name="author" required maxLength={40} autoComplete="nickname" /></label>
          <label>{t.category}<select name="category">{CATEGORIES.map(c => <option key={c} value={c}>{t[c]}</option>)}</select></label>
          <label>{t.subject}<input name="title" required maxLength={120} /></label>
          <label>{t.message}<textarea name="body" required rows={5} maxLength={4000} /></label>
          <button className="pill solid">{t.publish}</button>
        </form>
      </div>
    </Page>
  )
}
