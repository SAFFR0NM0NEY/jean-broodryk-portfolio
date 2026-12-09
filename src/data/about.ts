export const aboutSections = [
  {
    id: 'background', title: 'Professional background', paragraphs: [
      'My interest in programming began in 2011 through experimentation with existing software. During my teenage years, I began developing small programs and exploring practical applications of programming.',
      'In 2016, I began working in IT support through a paid part-time position at Safe Care Auto Electrical. My responsibilities included hardware maintenance, software troubleshooting, networking, business record digitisation and customer technical support.',
      'My subsequent employment within the security industry expanded my experience into physical server infrastructure, SQL databases, operational continuity, backup systems and disaster recovery.',
      'In May 2025, I entered a full-time technology-focused position at IT Certification Academy as a Software Development and Artificial Intelligence Trainer.',
      'Alongside my employment, I adopted a more structured approach to independent software development and began developing commercial applications and personal software products.',
    ],
  },
  {
    id: 'activities', title: 'Current professional activities',
    paragraphs: ['I currently work across three distinct professional areas:'],
    items: [
      'Independent software development and product development.',
      'Commercial software development and IT operations through Torvanta Global.',
      'Software development and artificial intelligence training at IT Certification Academy.',
    ],
  },
  {
    id: 'approach', title: 'Development approach', paragraphs: [
      'My development work covers requirements analysis, technical research, architecture, implementation, testing, deployment and maintenance.',
      'I use established software engineering principles, version control, structured validation, technical documentation and AI-assisted development tools to support the development process.',
    ],
  },
  {
    id: 'development', title: 'Academic and professional development', paragraphs: [
      'I maintain an active programme of independent technical study and professional certification.',
      'I have completed 14 technology certifications across Microsoft Azure, DevOps, database technologies, programming, artificial intelligence and Microsoft Office.',
      'My Recognition of Prior Learning application for the Eduvos Bachelor of Science in Information Technology (Software Engineering), NQF Level 7, is currently awaiting assessment feedback.',
    ],
  },
] satisfies ReadonlyArray<{ id: string; title: string; paragraphs: readonly string[]; items?: readonly string[] }>
