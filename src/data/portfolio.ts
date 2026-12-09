export const profile = {
  name: 'Jean Louis Broodryk',
  title: 'Software Engineer & Cloud Professional',
  country: 'South Africa',
  links: [
    { label: 'GitHub', url: 'https://github.com/SAFFR0NM0NEY' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/jean-broodryk-034821208/' },
  ],
} as const

export interface ProfilePhotograph { src: string; alt: string }
// Add an owner-approved public photograph only; the layout omits it while unset.
export const profilePhotograph: ProfilePhotograph | undefined = undefined

// Only owner-approved public content belongs in this module.
export const sections = [
  { path: '/', label: 'Home', description: 'Jean Louis Broodryk — Software Engineer & Cloud Professional in South Africa. Software development, application architecture and cloud infrastructure.' },
  { path: '/about', label: 'About', description: 'Professional profile and career direction.' },
  { path: '/experience', label: 'Professional Experience', description: 'Career history and professional contributions.' },
  { path: '/projects', label: 'Projects', description: 'Selected software projects and live demonstrations.' },
  { path: '/expertise', label: 'Technical Expertise', description: 'Technical competencies and areas of practice.' },
  { path: '/certifications', label: 'Certifications', description: 'Reviewed professional certifications.' },
  { path: '/education', label: 'Education', description: 'Education and professional development.' },
  { path: '/cv', label: 'CV', description: 'Professional CV overview for Jean Louis Broodryk. An approved downloadable corporate CV will be added when available.' },
  { path: '/contact', label: 'Contact', description: 'Approved professional contact options.' },
] as const

export const introduction = 'Independent software development, application architecture, cloud infrastructure and commercial technology solutions.'

export const summary = [
  'I develop software applications, business systems and cloud-based solutions, with a background in IT infrastructure, technical support and software development.',
  'My work includes full-stack web applications, desktop software, database architecture and independently developed software products. I am also a co-owner and Software Development Lead at Torvanta Global, where I am responsible for software development and technical operations.',
] as const

export const specialisations = [
  'Software engineering and application architecture',
  'Full-stack web development',
  'Cloud computing and Microsoft Azure',
  'Database engineering',
  'Desktop application development',
  'DevOps and development infrastructure',
] as const

export const professionalContext = '14 completed technology certifications. Paid, part-time IT experience began in January 2016; structured independent and commercial software development began in 2025.'
