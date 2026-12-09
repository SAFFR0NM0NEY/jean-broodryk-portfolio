import { Link } from 'react-router'
import { PageHeader } from '../components/PageHeader'
import { cvDocument } from '../data/contact'
import { profile, specialisations, summary, professionalContext } from '../data/portfolio'
import { experiences } from '../data/experience'

export function CvPage() {
  return <div className="page-entry section-stack"><PageHeader title="CV" description={`${profile.name} · ${profile.title} · ${profile.country}`} />
    <div className="panel prose"><h2>Corporate CV</h2>{cvDocument ? <a href={cvDocument.url} download={cvDocument.filename}>Download approved CV (PDF)</a> : <p>The downloadable corporate CV is not yet available. This web-based overview summarises the approved professional content.</p>}</div>
    <section className="content-section"><h2>Professional profile</h2><div className="prose">{summary.map(item => <p key={item}>{item}</p>)}<p>{professionalContext}</p></div></section>
    <section className="content-section"><h2>Technical specialisations</h2><ul className="content-list">{specialisations.map(item => <li key={item}>{item}</li>)}</ul></section>
    <section className="content-section"><h2>Experience overview</h2><div className="prose">{experiences.map(item => <div key={item.id}><h3>{item.title}</h3><p>{item.organisation} · {item.period}</p></div>)}<Link to="/experience">Full responsibilities and employment context →</Link></div></section>
    <section className="content-section"><h2>Qualifications & development</h2><div className="prose"><p>14 completed technology certifications. The Eduvos RPL application is awaiting assessment feedback; no degree or credit award is recorded.</p><div className="actions"><Link to="/certifications">Certification register</Link><Link to="/education">Education record</Link><Link to="/contact">Professional contact</Link></div></div></section>
  </div>
}
