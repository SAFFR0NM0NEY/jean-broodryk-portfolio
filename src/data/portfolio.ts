export const profile = {
  name: 'Jean Louis Broodryk',
  title: 'Software Engineer & Cloud Professional',
} as const

// Only owner-approved public content belongs in this module.
export const sections = [
  { path: '/', label: 'Home', description: 'Professional portfolio overview.' },
  { path: '/about', label: 'About', description: 'Professional profile and career direction.' },
  { path: '/experience', label: 'Professional Experience', description: 'Career history and professional contributions.' },
  { path: '/projects', label: 'Projects', description: 'Selected software projects and live demonstrations.' },
  { path: '/expertise', label: 'Technical Expertise', description: 'Technical competencies and areas of practice.' },
  { path: '/certifications', label: 'Certifications', description: 'Reviewed professional certifications.' },
  { path: '/education', label: 'Education', description: 'Education and professional development.' },
  { path: '/cv', label: 'CV', description: 'A downloadable curriculum vitae will be available after review.' },
  { path: '/contact', label: 'Contact', description: 'Approved professional contact options.' },
] as const
