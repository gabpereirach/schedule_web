import { Link, Route, Routes } from 'react-router'
import Layout from './components/Layout'
import Page from './components/Page'
import { useI18n } from './i18n'
import Download from './pages/Download'
import Forum from './pages/Forum'
import Home from './pages/Home'
import Modules from './pages/Modules'
import Notes from './pages/Notes'
import Projects from './pages/Projects'
import Sport from './pages/Sport'
import Support from './pages/Support'
import Tasks from './pages/Tasks'
import Thread from './pages/Thread'
import { ROUTES } from './routes'

function NotFound() {
  const { ui } = useI18n()
  return (
    <Page tone="pink" title={ui.notFound.title}>
      <Link className="pill solid" to={ROUTES.home}>{ui.notFound.back}</Link>
    </Page>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path={ROUTES.home} element={<Home />} />
        <Route path={ROUTES.tasks} element={<Tasks />} />
        <Route path={ROUTES.projects} element={<Projects />} />
        <Route path={ROUTES.sport} element={<Sport />} />
        <Route path={ROUTES.notes} element={<Notes />} />
        <Route path={ROUTES.modules} element={<Modules />} />
        <Route path={ROUTES.forum} element={<Forum />} />
        <Route path={`${ROUTES.forum}/:id`} element={<Thread />} />
        <Route path={ROUTES.support} element={<Support />} />
        <Route path={ROUTES.download} element={<Download />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
