import { PageHeader } from '../components/PageHeader'
import { contact } from '../data/contact'

export function ContactPage() {
  return <div className="page-entry section-stack"><PageHeader title="Contact" description="Professional profiles for connections, software development work and commercial enquiries." /><div className="stack">{contact.profiles.map(item => <section className="content-section" key={item.label}><h2><a href={item.url}>{item.label}</a></h2><p>{item.description}</p></section>)}</div>{contact.email && <section className="content-section"><h2>Email</h2><a href={`mailto:${contact.email}`}>{contact.email}</a></section>}</div>
}
