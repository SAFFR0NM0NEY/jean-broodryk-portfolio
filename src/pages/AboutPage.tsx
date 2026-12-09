import { PageHeader } from '../components/PageHeader'
import { aboutSections } from '../data/about'

export function AboutPage() {
  return <div className="page-entry section-stack">
    <PageHeader title="About" description="A background in IT support and infrastructure, with current work in software development, commercial technology and training." />
    {aboutSections.map(section => <section className="content-section" key={section.id} aria-labelledby={section.id}>
      <h2 id={section.id}>{section.title}</h2>
      <div className="prose">{section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        {section.items && <ul className="content-list">{section.items.map(item => <li key={item}>{item}</li>)}</ul>}
      </div>
    </section>)}
  </div>
}
