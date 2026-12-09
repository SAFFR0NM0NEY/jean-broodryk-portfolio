import { Link } from 'react-router'

export function NotFoundPage() {
  return <section className="page-entry stack"><p className="eyebrow">404</p><h1>Page not found</h1><p>This address does not match a portfolio page.</p><Link className="text-link" to="/">Return home</Link></section>
}
