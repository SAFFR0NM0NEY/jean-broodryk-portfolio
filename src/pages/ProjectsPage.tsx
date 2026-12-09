import { Link, useSearchParams } from 'react-router'
import { PageHeader } from '../components/PageHeader'
import { projectCategories, projects } from '../data/projects'

export function ProjectsPage() {
  const [params, setParams] = useSearchParams()
  const selected = projectCategories.find(category => category === params.get('category'))
  const filtered = projects.filter(project => !selected || project.category === selected)
  return <div className="page-entry section-stack">
    <PageHeader title="Projects" description="Independent software products, commercial development through Torvanta Global and institutional application work." />
    <div className="prose"><p>Project records reflect owner-supplied descriptions. Client and employer entries form a local review inventory pending owner publication review.</p>
      <fieldset className="filters"><legend>Filter projects by category</legend>{['All', ...projectCategories].map(category => <button key={category} aria-pressed={(selected ?? 'All') === category} onClick={() => setParams(category === 'All' ? {} : { category }, { preventScrollReset: true })}>{category}</button>)}</fieldset>
      <p role="status">{filtered.length} {filtered.length === 1 ? 'project' : 'projects'}</p>
    </div>
    <div className="directory-grid">{filtered.map(project => <article className="panel prose" key={project.slug}>
      <p className="eyebrow">{project.category} · {project.attribution}</p><h2><Link to={`/projects/${project.slug}`}>{project.name}</Link></h2><p>{project.summary}</p><p className="supporting-note">{project.status}</p>
    </article>)}</div>
  </div>
}
