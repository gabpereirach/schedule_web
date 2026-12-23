import { useState } from 'react'
import { Link } from 'react-router'
import Calendar from '../components/Calendar'
import ModuleSwitch from '../components/ModuleSwitch'
import Page from '../components/Page'
import { time } from '../dates'
import { fill, useI18n } from '../i18n'
import { ROUTES } from '../routes'
import { useDemo } from '../store'

export default function Home() {
  const { ui, name, date } = useI18n()
  const { tasks, plan, reset, isShown } = useDemo()
  const [picked, setPicked] = useState<string | null>(null)
  const [last, setLast] = useState<{ id: string; date: string; hour: number } | null>(null)
  const t = ui.home
  const open = tasks.filter(x => !x.date && x.status !== 'done')
  const message = picked ? fill(t.choose, { task: name('tasks', picked) })
    : last ? fill(t.planned, { task: name('tasks', last.id), date: date(last.date, { weekday: 'long', day: 'numeric', month: 'long' }), time: time(last.hour) })
    : open.length ? t.hint : ''

  return (
    <Page tone="pink" title={t.title} intro={t.intro}>
      <div className="app">
        <aside className="side">
          <section>
            <h2>{t.toPlan}</h2>
            <div className="todo">
              {open.map(x => (
                <button key={x.id} type="button" data-task={x.id} aria-pressed={picked === x.id} onClick={() => setPicked(picked === x.id ? null : x.id)}>
                  {name('tasks', x.id)}<small>{name('projects', x.project)}</small>
                </button>
              ))}
              {!open.length && <p>{t.allPlanned}</p>}
            </div>
          </section>
          <section><h2>{ui.nav.modules}</h2><ModuleSwitch id="sport" /></section>
        </aside>
        <Calendar picked={picked} message={message} onPlanned={(id, d, hour) => { plan(id, d, hour); setPicked(null); setLast({ id, date: d, hour }) }} />
      </div>
      <div className="under">
        <p>{t.sample}</p>
        <button type="button" className="pill line" onClick={() => { reset(); setPicked(null); setLast(null) }}>{t.reset}</button>
      </div>
      <h2 className="explore">{t.explore}</h2>
      <div className="rack">
        {(['tasks', 'projects', 'sport', 'notes'] as const).filter(isShown).map(p => (
          <Link key={p} className={`box ${p}`} to={ROUTES[p]}><h3>{ui.nav[p]}</h3><p>{ui[p].short}</p></Link>
        ))}
      </div>
    </Page>
  )
}
