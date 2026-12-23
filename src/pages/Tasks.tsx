import { useState } from 'react'
import Page from '../components/Page'
import { time } from '../dates'
import { fill, useI18n } from '../i18n'
import { STATUSES, useDemo } from '../store'

export default function Tasks() {
  const { ui, name, date } = useI18n()
  const { tasks, projects, advance } = useDemo()
  const [filter, setFilter] = useState<string | null>(null)
  const t = ui.tasks
  const action = { todo: t.start, doing: t.finish, done: t.reopen }
  return (
    <Page tone="plain" title={t.title} intro={t.intro}>
      <div className="pills" role="group" aria-label={t.filter}>
        {[null, ...projects.map(p => p.id)].map(id => (
          <button key={id ?? 'all'} type="button" className="pill line" aria-pressed={filter === id} onClick={() => setFilter(id)}>{id ? name('projects', id) : t.all}</button>
        ))}
      </div>
      <div className="board">
        {STATUSES.map(status => {
          const list = tasks.filter(x => x.status === status && (!filter || x.project === filter))
          return (
            <section key={status}>
              <header><h2>{t[status]}</h2><span>{list.length}</span></header>
              {list.map(x => (
                <div key={x.id} className="card">
                  <strong>{name('tasks', x.id)}</strong>
                  <span>{name('projects', x.project)}</span>
                  {x.date && x.hour !== null && <span>{fill(t.when, { date: date(x.date, { weekday: 'short', day: 'numeric', month: 'short' }), time: time(x.hour) })}</span>}
                  <button type="button" aria-label={`${action[status]} : ${name('tasks', x.id)}`} onClick={() => advance(x.id)}>{action[status]}</button>
                </div>
              ))}
              {!list.length && <p>{t.empty}</p>}
            </section>
          )
        })}
      </div>
    </Page>
  )
}
