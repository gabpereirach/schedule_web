import ModuleSwitch from '../components/ModuleSwitch'
import Page from '../components/Page'
import { useI18n } from '../i18n'
import { useDemo } from '../store'

export default function Modules() {
  const { ui } = useI18n()
  const { modules } = useDemo()
  const t = ui.modules
  return (
    <Page tone="pink" title={t.title} intro={t.intro}>
      <div className="rack tall">
        <section className="box agenda"><div><h2>{t.agenda}</h2><p>{t.agendaText}</p></div><strong>{t.always}</strong></section>
        <section className="box tasks"><div><h2>{t.core}</h2><p>{t.coreText}</p></div><strong>{t.always}</strong></section>
        <section className={`box sport${modules.sport ? '' : ' off'}`}><div><h2>{t.sport}</h2><p>{t.sportText}</p></div><ModuleSwitch id="sport" showState /></section>
        <section className={`box notes${modules.notes ? '' : ' off'}`}><div><h2>{t.notes}</h2><p>{t.notesText}</p></div><ModuleSwitch id="notes" showState /></section>
      </div>
    </Page>
  )
}
