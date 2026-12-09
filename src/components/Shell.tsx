import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { profile, sections } from '../data/portfolio'
import { projects } from '../data/projects'

export function Shell() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const mainRef = useRef<HTMLElement>(null)
  const previousPath = useRef(location.pathname)

  useEffect(() => {
    const section = sections.find(item => item.path === location.pathname)
    const project = projects.find(item => `/projects/${item.slug}` === location.pathname)
    document.title = `${project?.name ?? section?.label ?? 'Page not found'} | ${profile.name}`
    if (previousPath.current !== location.pathname) {
      mainRef.current?.focus()
      window.scrollTo(0, 0)
      previousPath.current = location.pathname
    }
  }, [location.pathname])

  return <div className="app-shell">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="site-header">
      <div className="container header-content">
        <Link className="identity" to="/" onClick={() => setMenuOpen(false)}>
          <span className="identity-name">{profile.name}</span>
          <span className="identity-title">{profile.title}</span>
        </Link>
        <button className="menu-toggle" aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(!menuOpen)}>Menu <span aria-hidden="true">{menuOpen ? '−' : '+'}</span></button>
        <nav id="primary-navigation" aria-label="Main navigation" className={menuOpen ? 'navigation is-open' : 'navigation'} onKeyDown={event => {
          if (event.key === 'Escape') {
            setMenuOpen(false)
            document.querySelector<HTMLButtonElement>('.menu-toggle')?.focus()
          }
        }}>
          {sections.map(section => <NavLink key={section.path} to={section.path} end={section.path === '/'} onClick={() => setMenuOpen(false)}>{section.label}</NavLink>)}
        </nav>
      </div>
    </header>
    <main id="main-content" ref={mainRef} tabIndex={-1} className="container main-content"><Outlet /></main>
    <footer className="site-footer"><div className="container footer-content"><span>{profile.name} · {profile.country}</span><nav className="profile-links" aria-label="Professional profiles">{profile.links.map(link => <a key={link.label} href={link.url}>{link.label}</a>)}</nav><span>Professional portfolio · In development</span></div></footer>
  </div>
}
