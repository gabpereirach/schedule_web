import { fill, useI18n } from '../i18n'
import { GRADE_COUNT, useDemo, WORKOUTS, type ModuleId } from '../store'

export default function ModuleSwitch({ id, showState = false }: { id: ModuleId; showState?: boolean }) {
  const { ui } = useI18n()
  const { modules, toggle } = useDemo()
  const m = ui.modules
  const on = modules[id]
  const what = id === 'sport' ? fill(m.sessions, { n: WORKOUTS.length }) : fill(m.grades, { n: GRADE_COUNT })
  return (
    <button type="button" className="sw" role="switch" aria-checked={on} aria-label={m[id]} data-module={id} onClick={() => toggle(id)}>
      <span>{showState ? (on ? m.on : m.off) : m[id]}<small>{on ? what : fill(m.kept, { what })}</small></span>
      <i />
    </button>
  )
}

/** Message affiché à la place du contenu d'un module masqué. */
export function HiddenModule({ id }: { id: ModuleId }) {
  const { ui } = useI18n()
  const { toggle } = useDemo()
  return (
    <div className="sheet off-note">
      <span>{fill(ui.modules.hidden, { module: ui.modules[id] })}</span>
      <button type="button" className="pill solid" onClick={() => toggle(id)}>{ui.modules.enable}</button>
    </div>
  )
}
