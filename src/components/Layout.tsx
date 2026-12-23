import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { LANGS, useI18n, type Lang } from '../i18n'
import { ROUTES } from '../routes'
import { useDemo } from '../store'

const DEMO_PAGES = ['home', 'tasks', 'projects', 'sport', 'notes', 'modules'] as const

export default function Layout() {
  const { ui, lang, setLang } = useI18n()
  const { isShown } = useDemo()
  const { pathname } = useLocation()
  const path = pathname.replace(/\/+$/, '') || '/'
  const inDemo = DEMO_PAGES.some(p => ROUTES[p] === path)
  // Un module masqué quitte le menu ; sa page reste accessible par son adresse.
  const menu = DEMO_PAGES.filter(isShown)

  // Accolades nécessaires : scrollTo renvoie une promesse dans les navigateurs récents.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <a className="skip" href="#content">{ui.nav.skip}</a>
      <header className="top">
        <Link className="logo" to={ROUTES.home}>rek</Link>
        <nav aria-label={ui.nav.main}>
          <Link to={ROUTES.home} className={inDemo ? 'active' : undefined}>{ui.nav.demo}</Link>
          <NavLink to={ROUTES.forum}>{ui.nav.forum}</NavLink>
          <NavLink to={ROUTES.support}>{ui.nav.support}</NavLink>
          <NavLink to={ROUTES.download}>{ui.nav.download}</NavLink>
        </nav>
        <select id="lang" aria-label={ui.nav.language} value={lang} onChange={e => setLang(e.target.value as Lang)}>
          {Object.entries(LANGS).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </select>
      </header>
      {inDemo && (
        <nav className="sub" aria-label={ui.nav.sections}>
          {menu.map(p => <NavLink key={p} to={ROUTES[p]} end>{ui.nav[p]}</NavLink>)}
        </nav>
      )}
      <main id="content" tabIndex={-1}><Outlet /></main>
      <footer>
        <Link className="logo" to={ROUTES.home}>rek</Link>
        <span>{ui.tagline}</span>
      </footer>
    </>
  )
}
