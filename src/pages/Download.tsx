import Page from '../components/Page'
import { useI18n } from '../i18n'

export default function Download() {
  const { ui } = useI18n()
  const t = ui.download
  return (
    <Page tone="pink" title={t.title} intro={t.intro}>
      <div className="sheet"><h2>{t.unavailable}</h2><p>{t.text}</p></div>
    </Page>
  )
}
