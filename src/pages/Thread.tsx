import type { FormEvent } from 'react'
import { Link, useParams } from 'react-router'
import Page from '../components/Page'
import { useForum } from '../forum'
import { fill, useI18n } from '../i18n'
import { ROUTES } from '../routes'

export default function Thread() {
  const { id } = useParams()
  const { ui, date } = useI18n()
  const { topics, addReply } = useForum()
  const t = ui.forum
  const topic = topics.find(x => x.id === id)
  const back = <Link className="pill line" to={ROUTES.forum}>{t.back}</Link>
  if (!topic) return <Page tone="plain" title={t.missing}>{back}</Page>

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const author = String(f.get('author') ?? '').trim()
    const body = String(f.get('body') ?? '').trim()
    if (!author || !body) return
    addReply(topic!.id, author, body)
    e.currentTarget.reset()
  }

  return (
    <Page tone="plain" title={topic.title}>
      <div className="thread">
        {[topic, ...topic.replies].map((m, i) => (
          <article key={i} className={i ? 'panel' : 'panel first'}>
            <header><strong>{m.author}</strong><span>{date(m.date, { day: 'numeric', month: 'long', year: 'numeric' })}</span></header>
            <p>{m.body}</p>
          </article>
        ))}
        <p>{fill(t.replies, { n: topic.replies.length })}</p>
        <form className="panel" onSubmit={submit}>
          <label>{t.name}<input name="author" required maxLength={40} autoComplete="nickname" /></label>
          <label>{t.reply}<textarea name="body" required rows={4} maxLength={4000} /></label>
          <button className="pill solid">{t.send}</button>
        </form>
        <p className="notice">{t.notice}</p>
        {back}
      </div>
    </Page>
  )
}
