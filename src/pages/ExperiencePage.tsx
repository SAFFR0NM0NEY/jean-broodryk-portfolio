import { PageHeader } from '../components/PageHeader'
import { experiences, experienceGroups } from '../data/experience'

export function ExperiencePage() {
  return <div className="page-entry section-stack">
    <PageHeader title="Professional Experience" description="Current software development and training activities, followed by earlier experience in IT support, infrastructure and operations." />
    <nav className="section-navigation" aria-label="Experience sections">{experienceGroups.map(group => <a key={group.id} href={`#${group.id}`}>{group.title}</a>)}</nav>
    {experienceGroups.map(group => <section key={group.id} className="experience-group" aria-labelledby={group.id}>
      <div className="group-header"><h2 id={group.id}>{group.title}</h2><p>{group.description}</p></div>
      {experiences.filter(experience => experience.group === group.id).map(experience => <article className="experience-entry" key={experience.id} aria-labelledby={`role-${experience.id}`}>
        <p className="experience-period">{experience.period}</p>
        <div className="prose"><header><h3 id={`role-${experience.id}`}>{experience.title}</h3><p className="organisation">{experience.organisation}{experience.location && ` · ${experience.location}`}</p></header>
          {experience.context && <p className="experience-context">{experience.context}</p>}
          <ul className="content-list">{experience.responsibilities.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
      </article>)}
    </section>)}
  </div>
}
