import { useState } from 'react'
import { HiddenModule } from '../components/ModuleSwitch'
import Page from '../components/Page'
import { time } from '../dates'
import { fill, useI18n } from '../i18n'
import { useDemo, WORKOUTS } from '../store'

export default function Sport() {
  const { ui, demo, name, date } = useI18n()
  const { modules, entriesOn } = useDemo()
  const [current, setCurrent] = useState(WORKOUTS[0])
  const t = ui.sport
  const exercises = (demo.workouts as Record<string, string[][]>)[current.id] ?? []
  return (
    <Page tone="orange" title={t.title} intro={t.intro}>
      {modules.sport ? (
        <div className="two">
          <section className="sheet">
            <div className="pills" role="group" aria-label={t.session}>
              {WORKOUTS.map(w => <button key={w.id} type="button" className="pill line" aria-pressed={w === current} onClick={() => setCurrent(w)}>{name('events', w.id)}</button>)}
            </div>
            <ul className="ex">{exercises.map(([exercise, detail]) => <li key={exercise}><b>{exercise}</b><span>{detail}</span></li>)}</ul>
          </section>
          <section className="sheet">
            <h2>{fill(t.inAgenda, { day: date(current.date, { weekday: 'long' }) })}</h2>
            <div className="dayview">
              {entriesOn(current.date).map(e => (
                <div key={e.kind + e.id} className={e.kind === 'sport' ? 'on' : undefined}>{name(e.kind === 'task' ? 'tasks' : 'events', e.id)}<span>{time(e.hour)}</span></div>
              ))}
            </div>
          </section>
        </div>
      ) : <HiddenModule id="sport" />}
    </Page>
  )
}
