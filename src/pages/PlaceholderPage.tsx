import type { sections } from '../data/portfolio'

export function PlaceholderPage({ section }: { section: (typeof sections)[number] }) {
  return <section className="page-entry stack"><div><p className="eyebrow">Professional portfolio</p><h1>{section.label}</h1><p className="intro">{section.description}</p></div><div className="panel"><h2>Content in preparation</h2><p>Reviewed professional content will be added in a future phase.</p></div></section>
}
