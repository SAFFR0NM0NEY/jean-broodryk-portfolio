export interface ContactDetails {
  email?: string
  profiles: readonly { label: string; url: string; description: string }[]
}
export const contact: ContactDetails = {
  email: 'broodrykjl@gmail.com',
  profiles: [
    { label: 'GitHub', url: 'https://github.com/SAFFR0NM0NEY', description: 'Public repositories and software development work.' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/jean-broodryk-034821208/', description: 'Professional profile and connections.' },
    { label: 'Torvanta Global', url: 'https://torvantaglobal.com', description: 'Commercial software development and technology services.' },
  ],
}

// Owner-approved public PDF; preserve the original bytes when publishing.
export const cvDocument: { url: string; filename: string } | undefined = {
  url: '/Jean_Louis_Broodryk_Public_CV.pdf',
  filename: 'Jean_Louis_Broodryk_Public_CV.pdf',
}
