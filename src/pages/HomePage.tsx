import { Link } from 'react-router'
import { profile } from '../data/portfolio'

export function HomePage() {
  return <div className="stack page-entry">
    <section className="hero" aria-labelledby="home-heading">
      <p className="eyebrow">Professional portfolio</p>
      <h1 id="home-heading">{profile.name}</h1>
      <p className="hero-title">{profile.title}</p>
      <p className="intro">Experience, technical expertise and selected work. This portfolio is being prepared with reviewed professional content.</p>
      <div className="actions"><Link className="button" to="/projects">Explore projects <span aria-hidden="true">→</span></Link><Link className="text-link" to="/about">About Jean</Link></div>
    </section>
    <section className="panel" aria-labelledby="foundation-heading"><p className="eyebrow">Portfolio status</p><h2 id="foundation-heading">A foundation for the work ahead.</h2><p>The navigation and application structure are ready. Professional experience, projects, qualifications and a downloadable CV will be added after review.</p></section>
  </div>
}
