import type { ProfilePhotograph } from '../data/portfolio'

export function ProfileImage({ photograph }: { photograph?: ProfilePhotograph }) {
  if (!photograph) return null
  return <img className="profile-image" src={photograph.src} alt={photograph.alt} width="160" height="160" decoding="async" />
}
