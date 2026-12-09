import { PageHeader } from '../components/PageHeader'
import { expertiseCategories } from '../data/expertise'

export function ExpertisePage() {
  return <div className="page-entry section-stack"><PageHeader title="Technical Expertise" description="A directory of practical competencies, developing areas and foundational familiarity. This is a professional self-description, not an independently assessed proficiency register." />
    <nav className="section-navigation" aria-label="Expertise categories">{expertiseCategories.map(category => <a href={`#${category.id}`} key={category.id}>{category.title}</a>)}</nav>
    {expertiseCategories.map(category => <section className="content-section" key={category.id} aria-labelledby={category.id}><h2 id={category.id}>{category.title}</h2><div className="prose">{category.note && <p>{category.note}</p>}<ul className="content-list skill-directory">{category.items.map(item => <li key={item}>{item}</li>)}</ul></div></section>)}
  </div>
}
