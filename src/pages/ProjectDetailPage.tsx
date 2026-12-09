import { Link, useParams } from 'react-router'
import { PageHeader } from '../components/PageHeader'
import { projects } from '../data/projects'
import { NotFoundPage } from './NotFoundPage'

export function ProjectDetailPage() {
  const { slug } = useParams()
  const project = projects.find(item => item.slug === slug)
  if (!project) return <NotFoundPage />
  return <div className="page-entry section-stack">
    <Link to="/projects">← All projects</Link>
    <PageHeader title={project.name} description={project.summary} />
    <dl className="record-meta"><div><dt>Attribution</dt><dd>{project.category} · {project.attribution}</dd></div><div><dt>Development status</dt><dd>{project.status}</dd></div></dl>
    <section className="content-section"><h2>Technical overview</h2><div className="prose"><p>{project.technicalDescription}</p>{project.technologies.length > 0 && <p>Technologies: {project.technologies.join(', ')}.</p>}</div></section>
    {project.capabilities.length > 0 && <section className="content-section"><h2>Implemented capabilities</h2><ul className="content-list">{project.capabilities.map(item => <li key={item}>{item}</li>)}</ul></section>}
    <section className="content-section"><h2>Owner responsibilities</h2>{project.responsibilities?.length ? <ul className="content-list">{project.responsibilities.map(item => <li key={item}>{item}</li>)}</ul> : <p>Project-specific responsibilities have not yet been documented for this case study.</p>}</section>
    {project.caseStudy?.map(section => <section className="content-section" key={section.title}><h2>{section.title}</h2><p>{section.text}</p></section>)}
    {project.screenshots?.map(screenshot => <figure className="project-figure" key={screenshot.src}><img className="project-image" src={screenshot.src} alt={screenshot.alt} loading="lazy" decoding="async" />{screenshot.caption && <figcaption>{screenshot.caption}</figcaption>}</figure>)}
    {(project.sourceUrl || project.liveUrl || project.demoUrl) && <div className="actions">{project.sourceUrl && <a href={project.sourceUrl}>Public source repository</a>}{project.liveUrl && <a href={project.liveUrl}>Public website</a>}{project.demoUrl && <a href={project.demoUrl}>Live demonstration</a>}</div>}
  </div>
}
