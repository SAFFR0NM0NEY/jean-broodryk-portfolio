import { PageHeader } from '../components/PageHeader'
import { education } from '../data/education'

export function EducationPage() {
  return <div className="page-entry section-stack"><PageHeader title="Education" description="Recorded education, an application through Recognition of Prior Learning and additional professional training." />{education.map(item => <section className="content-section" key={item.institution}><div className="prose"><h2>{item.institution}</h2><p>{item.period}</p></div><div className="prose"><h3>{item.title}</h3>{item.details.map(detail => <p key={detail}>{detail}</p>)}</div></section>)}</div>
}
