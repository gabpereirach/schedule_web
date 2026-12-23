import { HiddenModule } from '../components/ModuleSwitch'
import Page from '../components/Page'
import { useI18n } from '../i18n'
import { DATA, useDemo, type GradeNode } from '../store'

/** `open` : la première branche est dépliée à l'arrivée. */
function Branch({ node, open }: { node: GradeNode; open: boolean }) {
  const { name, number } = useI18n()
  return (
    <details open={open}>
      <summary>{name('grades', node.id)}</summary>
      {node.children?.map((c, i) => <Branch key={c.id} node={c} open={open && i === 0} />)}
      {node.grades && <ul className="gr">{node.grades.map(g => <li key={g.id}><span>{name('grades', g.id)}</span><b>{number(g.value)} / 20</b></li>)}</ul>}
    </details>
  )
}

export default function Notes() {
  const { ui } = useI18n()
  const { modules } = useDemo()
  return (
    <Page tone="yellow" title={ui.notes.title} intro={ui.notes.intro}>
      {modules.notes ? <div className="sheet"><Branch node={DATA.grades} open /></div> : <HiddenModule id="notes" />}
    </Page>
  )
}
