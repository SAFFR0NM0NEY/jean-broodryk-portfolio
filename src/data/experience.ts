export interface Experience {
  id: string
  title: string
  organisation: string
  location?: string
  period: string
  group: 'concurrent' | 'current-employment' | 'previous-employment'
  context?: string
  responsibilities: readonly string[]
}

export const experiences: readonly Experience[] = [
  {
    id: 'independent', title: 'Independent Software Developer', organisation: 'Independent application and product development', period: '2025 – Present', group: 'concurrent',
    responsibilities: [
      'Requirements analysis, technical research and architectural planning.',
      'Full-stack web and desktop application development.',
      'Database architecture, authentication and cloud infrastructure.',
      'Software testing, validation, deployment and maintenance.',
      'Version control, technical documentation and controlled releases.',
      'AI-assisted implementation and concurrent project development.',
      'Independent software product development and technical research.',
    ],
  },
  {
    id: 'torvanta', title: 'Co-owner & Software Development Lead', organisation: 'Torvanta Global', location: 'South Africa', period: 'Late 2025 – Present', group: 'concurrent',
    context: 'Concurrent business ownership and technical development role. Torvanta Global is a registered South African company.',
    responsibilities: [
      'Lead software development and technical operations.',
      'Develop commercial software products and client-specific solutions.',
      'Manage technical architecture, implementation, validation and deployment.',
      'Develop business management applications, desktop software and corporate websites.',
      'Establish reusable software components and configurable website frameworks.',
      'Maintain development infrastructure and commercial applications.',
    ],
  },
  {
    id: 'itca', title: 'Trainer — Software Development & Artificial Intelligence', organisation: 'IT Certification Academy', location: 'Potchefstroom', period: 'May 2025 – Present', group: 'current-employment',
    responsibilities: [
      'Deliver NQF Level 5 Software Development instruction.',
      'Provide international programming and cloud certification preparation.',
      'Deliver software development and artificial intelligence instruction.',
      'Manage assessments, marking, lesson planning and academic responsibilities for assigned groups.',
      'Supervise student software development projects and provide technical guidance.',
      'Supplement prescribed educational material with specialised exercises and demonstrations.',
      'Develop and deliver corporate AI training, including industry-specific training for legal professionals.',
      'Deliver customised Microsoft Office training.',
      'Manage examination room administration, maintenance and technical support.',
      'Collaborate on institutional Microsoft Office and SharePoint solutions.',
      'Develop and maintain the employer-requested ITCA Data Capture application.',
    ],
  },
  {
    id: 'cpi', title: 'Control Room Operator', organisation: 'CPI Security', location: 'Carletonville', period: 'February 2024 – April 2025', group: 'previous-employment',
    context: 'Additional responsibilities: On-site IT infrastructure support.',
    responsibilities: [
      'Proactive identification and escalation of infrastructure, SQL database and network problems.',
      'Technical support in collaboration with the Head of IT.',
      'Hardware and software troubleshooting.',
      'Operational continuity during monitoring and database outages.',
      'Training colleagues in alternative signal-monitoring procedures.',
      'Recommendations for backup power continuity and server infrastructure redundancy.',
      'Security monitoring and response dispatching.',
    ],
  },
  {
    id: 'gladiator', title: 'Control Room Operator', organisation: 'Gladiator Community Protection Services', location: 'Carletonville', period: 'February 2022 – October 2023', group: 'previous-employment',
    context: 'Additional responsibilities: Primary on-site IT infrastructure support.',
    responsibilities: [
      'Physical server maintenance and preventive hardware maintenance.',
      'SQL database support for operational security systems.',
      'On-site backups, disaster recovery and system restoration.',
      'Hardware, software and workstation troubleshooting.',
      'Technical equipment configuration.',
      'Alarm monitoring, CCTV and response dispatching.',
    ],
  },
  {
    id: 'adlams', title: 'Cashier — Part-Time', organisation: 'Adlams Pharmacy', location: 'Carletonville', period: 'May 2021 – February 2022', group: 'previous-employment',
    context: 'IT support was an additional contribution rather than the formal employment position.',
    responsibilities: [
      'Point-of-sale and pharmacy software operation.',
      'Stock management and training of new cashiers.',
      'Supplementary computer maintenance and internal technical support.',
    ],
  },
  {
    id: 'safe-care', title: 'IT Support Specialist — Part-Time', organisation: 'Safe Care Auto Electrical', location: 'Carletonville', period: 'January 2016 – February 2022', group: 'previous-employment',
    responsibilities: [
      'Independent day-to-day technical support under the direction of the business owner.',
      'Computer and laptop repairs, upgrades and troubleshooting.',
      'Mobile device support and device configuration.',
      'Wireless networking and peripheral maintenance.',
      'Printer troubleshooting and maintenance.',
      'Microsoft Office and Excel-based business record support.',
      'Business record digitisation, backups and data management.',
      'Technical support services for employees and external customers.',
    ],
  },
]

export const experienceGroups = [
  { id: 'concurrent', title: 'Independent development & business', description: 'Concurrent professional activities alongside formal employment.' },
  { id: 'current-employment', title: 'Current employment', description: 'Full-time technology instruction and development responsibilities.' },
  { id: 'previous-employment', title: 'Previous employment', description: 'Earlier roles in IT support, infrastructure and operational environments, listed by start date in reverse chronological order.' },
] as const
