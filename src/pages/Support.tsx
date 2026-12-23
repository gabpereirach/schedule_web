import { useState, type FormEvent } from 'react'
import Page from '../components/Page'
import { toIso } from '../dates'
import { useI18n } from '../i18n'
import { useStored } from '../storage'

/** `topic` : position du sujet dans ui.support.topics. */
interface Ticket { id: number; topic: number; details: string; date: string }

export default function Support() {
  const { ui, demo, date } = useI18n()
  const [query, setQuery] = useState('')
  const [saved, setSaved] = useState(false)
  // À remplacer par un appel à une API pour envoyer réellement les demandes.
  const [tickets, setTickets] = useStored<Ticket[]>('rek-support', [], Array.isArray)
  const t = ui.support
  const faq = demo.faq.filter(x => `${x.q} ${x.a}`.toLowerCase().includes(query.trim().toLowerCase()))

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const details = String(f.get('details') ?? '').trim()
    if (!details) return
    setTickets(list => [{ id: Date.now(), topic: Number(f.get('topic')), details, date: toIso(new Date()) }, ...list])
    setSaved(true)
    e.currentTarget.reset()
  }

  return (
    <Page tone="plain" title={t.title} intro={t.intro}>
      <div className="split">
        <section>
          <h2>{t.faq}</h2>
          <input id="faq-search" type="search" aria-label={t.search} placeholder={t.search} value={query} onChange={e => setQuery(e.target.value)} />
          <div className="faq">{faq.map((x, i) => <details key={x.q} open={i === 0}><summary>{x.q}</summary><p>{x.a}</p></details>)}</div>
          {!faq.length && <p>{t.none}</p>}
        </section>
        <div>
          <form className="panel" onSubmit={submit} onChange={() => setSaved(false)}>
            <h2>{t.form}</h2>
            <p className="notice">{t.notice}</p>
            <label>{t.topic}<select name="topic">{t.topics.map((x, i) => <option key={x} value={i}>{x}</option>)}</select></label>
            <label>{t.details}<textarea name="details" required rows={6} maxLength={4000} /></label>
            <button className="pill solid">{t.save}</button>
            <p role="status">{saved ? t.saved : ''}</p>
          </form>
          {tickets.length > 0 && (
            <section className="tickets">
              <h2>{t.mine}</h2>
              {tickets.map(x => (
                <article key={x.id} className="panel">
                  <header><strong>{t.topics[x.topic]}</strong><span>{date(x.date, { day: 'numeric', month: 'long', year: 'numeric' })}</span></header>
                  <p>{x.details}</p>
                  <button type="button" className="pill line" onClick={() => setTickets(list => list.filter(y => y.id !== x.id))}>{t.remove}</button>
                </article>
              ))}
            </section>
          )}
        </div>
      </div>
    </Page>
  )
}
