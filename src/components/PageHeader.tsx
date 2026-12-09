export function PageHeader({ title, description }: { title: string; description: string }) {
  return <header className="page-header"><p className="eyebrow">Professional portfolio</p><h1>{title}</h1><p className="intro">{description}</p></header>
}
