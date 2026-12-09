import type { sections } from '../data/portfolio'
import { PageHeader } from '../components/PageHeader'

export function PlaceholderPage({ section }: { section: (typeof sections)[number] }) {
  return <section className="page-entry stack"><PageHeader title={section.label} description={section.description} /><div className="panel"><h2>Content in preparation</h2><p>Reviewed professional content will be added in a future phase.</p></div></section>
}
