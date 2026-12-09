export interface ContactDetails {
  email?: string
  profiles: readonly { label: string; url: string; description: string }[]
}
export const contact: ContactDetails = {
  profiles: [
    { label: 'GitHub', url: 'https://github.com/SAFFR0NM0NEY', description: 'Public repositories and software development work.' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/jean-broodryk-034821208/', description: 'Professional profile and connections.' },
    { label: 'Torvanta Global', url: 'https://torvantaglobal.com', description: 'Commercial software development and technology services.' },
  ],
}

// Set only after the owner supplies and approves a public traditional corporate CV.
export const cvDocument: { url: string; filename: string } | undefined = undefined
