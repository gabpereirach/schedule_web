import Page from '../components/Page'
import { addDays, addMonths, diffDays } from '../dates'
import { fill, useI18n } from '../i18n'
import { DATA, useDemo } from '../store'

const { start, end } = DATA.timeline
const width = (days: number) => `${(days / (diffDays(start, end) + 1)) * 100}%`
const left = (iso: string) => width(diffDays(start, iso))
const months = [start]
for (let m = addMonths(start, 1); m <= end; m = addMonths(m, 1)) months.push(m)

export default function Projects() {
  const { ui, name, date } = useI18n()
  const { projects, postpone, cancelDelay, canPostpone } = useDemo()
  const t = ui.projects
  const short = (iso: string) => date(iso, { day: 'numeric', month: 'short' })
  return (
    <Page tone="blue" title={t.title} intro={t.intro}>
      <div className="months" aria-hidden="true">{months.map(m => <span key={m} style={{ left: left(m) }}>{date(m, { month: 'short' })}</span>)}</div>
      {projects.map(p => (
        <section key={p.id} className="row">
          <div className="rowhead">
            <h2>{name('projects', p.id)}</h2>
            <div className="pills">
              <button type="button" className="pill line" disabled={!canPostpone(p)} onClick={() => postpone(p.id)}>{t.delay}</button>
              <button type="button" className="pill line" disabled={!p.delay} onClick={() => cancelDelay(p.id)}>{t.undo}</button>
            </div>
          </div>
          <div className="track">
            <i className={p.delay ? 'cut' : undefined} style={{ left: left(p.start), width: width(diffDays(p.start, p.end) + 1) }} />
            {p.delay > 0 && <i className="late" style={{ left: left(addDays(p.end, 1)), width: width(p.delay) }} />}
          </div>
          <p>{fill(p.delay ? t.late : t.onTime, { start: short(p.start), end: short(addDays(p.end, p.delay)), initial: short(p.end), n: p.delay })}</p>
        </section>
      ))}
    </Page>
  )
}
