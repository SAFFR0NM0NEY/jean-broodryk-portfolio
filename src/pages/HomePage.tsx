import { Link } from 'react-router'
import { introduction, professionalContext, profile, profilePhotograph, specialisations, summary } from '../data/portfolio'
import { ProfileImage } from '../components/ProfileImage'
import { cvDocument } from '../data/contact'

export function HomePage() {
  return <div className="section-stack page-entry">
    <section className="hero" aria-labelledby="home-heading">
      <ProfileImage photograph={profilePhotograph} />
      <p className="eyebrow">Professional portfolio · {profile.country}</p>
      <h1 id="home-heading">{profile.name}</h1>
      <p className="hero-title">{profile.title}</p>
      <p className="intro">{introduction}</p>
      <div className="actions"><Link className="button" to="/projects">Explore projects <span aria-hidden="true">→</span></Link><Link className="text-link" to="/experience">Professional experience</Link></div>
    </section>
    <section className="content-section" aria-labelledby="summary-heading"><h2 id="summary-heading">Software development, grounded in IT experience.</h2><div className="prose">{summary.map(paragraph => <p key={paragraph}>{paragraph}</p>)}<Link className="text-link" to="/about">More about my background →</Link></div></section>
    <section className="panel" aria-labelledby="specialisations-heading"><h2 id="specialisations-heading">Primary technical specialisations</h2><ul className="specialisations content-list">{specialisations.map(item => <li key={item}>{item}</li>)}</ul></section>
    <section className="content-section" aria-labelledby="development-heading"><h2 id="development-heading">Professional development</h2><div className="prose"><p>{professionalContext}</p><div className="actions"><Link className="text-link" to="/certifications">Certifications</Link><Link className="text-link" to="/cv">CV</Link>{cvDocument && <a className="text-link" href={cvDocument.url} download={cvDocument.filename}>Download CV (PDF)</a>}</div>{!cvDocument && <p className="supporting-note">The downloadable corporate CV is not yet available.</p>}</div></section>
  </div>
}
