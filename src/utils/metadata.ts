import { profile, sections } from '../data/portfolio'
import { projects } from '../data/projects'

export function updatePageMetadata(path: string) {
  const section = sections.find(item => item.path === path)
  const project = projects.find(item => `/projects/${item.slug}` === path)
  const title = `${project?.name ?? section?.label ?? 'Page not found'} | ${profile.name}`
  const description = project?.summary ?? section?.description ?? 'This address does not match a portfolio page.'
  document.title = title
  const setMeta = (attribute: 'name' | 'property', key: string, content: string) => {
    let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
    if (!tag) {
      tag = document.createElement('meta')
      tag.setAttribute(attribute, key)
      document.head.append(tag)
    }
    tag.content = content
  }
  setMeta('name', 'description', description)
  setMeta('name', 'robots', section || project ? 'index, follow' : 'noindex, follow')
  setMeta('property', 'og:title', title)
  setMeta('property', 'og:description', description)
  setMeta('name', 'twitter:title', title)
  setMeta('name', 'twitter:description', description)
}
