export const projectCategories = ['Independent', 'Commercial', 'Institutional'] as const
export type ProjectCategory = (typeof projectCategories)[number]
export interface Project {
  name: string
  slug: string
  category: ProjectCategory
  attribution: string
  summary: string
  technicalDescription: string
  technologies: readonly string[]
  status: string
  responsibilities?: readonly string[]
  capabilities: readonly string[]
  screenshots?: readonly { src: string; alt: string; caption?: string }[]
  sourceUrl?: string
  liveUrl?: string
  demoUrl?: string
  caseStudy?: readonly { title: string; text: string }[]
}

export const projects: readonly Project[] = [
  {
    name: 'CertSim Platform', slug: 'certsim-platform', category: 'Independent', attribution: 'Independent software development',
    summary: 'Certification-practice and assessment platform.',
    technicalDescription: 'React and Vite application with Supabase and PostgreSQL. Uses server-authoritative scoring, access controls, Row-Level Security and controlled publication workflows. Source remains private.',
    technologies: ['React', 'Vite', 'Supabase', 'PostgreSQL'], status: 'Established application under continued development',
    capabilities: ['Authenticated assessment delivery', 'Server-authoritative scoring', 'Access controls and RLS', 'Database architecture', 'Controlled publication workflows'],
  },
  {
    name: 'ClassWeave', slug: 'classweave', category: 'Independent', attribution: 'Independent software development',
    summary: 'Desktop timetable planning application.', technicalDescription: 'C# and .NET WPF application using constraint-based scheduling and backtracking.', technologies: ['C#', '.NET', 'WPF'], status: 'Evaluation beta',
    capabilities: ['Constraint-based scheduling', 'Backtracking', 'Conflict detection', 'Resource management', 'Manual timetable editing'], sourceUrl: 'https://github.com/SAFFR0NM0NEY/ClassWeave',
  },
  {
    name: 'FolioScope', slug: 'folioscope', category: 'Independent', attribution: 'Independent software development',
    summary: 'Local document indexing and search application.', technicalDescription: 'Java and JavaFX application using Apache Lucene, PDFBox, Apache POI and document extraction libraries. Demonstrates information retrieval, asynchronous processing and local privacy-conscious architecture.', technologies: ['Java', 'JavaFX', 'Apache Lucene', 'PDFBox', 'Apache POI'], status: 'Evaluation beta',
    capabilities: ['Local document indexing', 'Document search and extraction', 'Asynchronous processing'], sourceUrl: 'https://github.com/SAFFR0NM0NEY/FolioScope',
  },
  {
    name: 'TransferPilot', slug: 'transferpilot', category: 'Independent', attribution: 'Independent software development',
    summary: 'Desktop download manager with transfer recovery.', technicalDescription: 'Java and JavaFX application with persistent queues, concurrent HTTP transfers and SHA-256 integrity checking.', technologies: ['Java', 'JavaFX'], status: 'Desktop beta',
    capabilities: ['Persistent queues', 'Concurrent HTTP transfers', 'Pause and resume', 'SHA-256 integrity checking', 'Interrupted-transfer recovery'], sourceUrl: 'https://github.com/SAFFR0NM0NEY/TransferPilot',
  },
  {
    name: 'CaseDesk', slug: 'casedesk', category: 'Independent', attribution: 'Independent software development',
    summary: 'Local service desk application.', technicalDescription: 'C#, .NET and ASP.NET Core Blazor application for local service operations. Not a production multi-user service.', technologies: ['C#', '.NET', 'ASP.NET Core', 'Blazor'], status: 'Evaluation beta',
    capabilities: ['Incidents and service requests', 'Asset management', 'SLA tracking', 'Knowledge articles', 'Change management', 'Reporting'], sourceUrl: 'https://github.com/SAFFR0NM0NEY/CaseDesk',
  },
  {
    name: 'SM38 Trading AI', slug: 'sm38-trading-ai', category: 'Independent', attribution: 'Independent software development',
    summary: 'Experimental machine learning application with trading infrastructure.', technicalDescription: 'Python and TensorFlow application incorporating model training, inference, operational monitoring and recovery workflows. Profitability, investment performance and production readiness have not been verified.', technologies: ['Python', 'TensorFlow'], status: 'Experimental',
    capabilities: ['Model training and inference', 'Trading infrastructure', 'Operational monitoring', 'Recovery workflows'],
  },
  {
    name: 'PositionPro', slug: 'positionpro', category: 'Independent', attribution: 'Independent software development',
    summary: 'Financial risk and position-sizing utility.', technicalDescription: 'React and JavaScript utility with a modular calculation engine designed around transparent mathematical operations and offline functionality.', technologies: ['React', 'JavaScript'], status: 'Development project',
    capabilities: ['Risk and position-sizing calculations', 'Modular calculation engine', 'Offline functionality'],
  },
  {
    name: 'Assessment Operations Manager', slug: 'assessment-operations-manager', category: 'Independent', attribution: 'Independent software development',
    summary: 'Assessment operations and workflow reference application.', technicalDescription: 'React, TypeScript and Electron application with database-backed architecture and planned backend evolution. An independent reference application; no institutional adoption or commissioning is claimed.', technologies: ['React', 'TypeScript', 'Electron'], status: 'Under development',
    capabilities: ['Assessment operations and workflow reference'],
  },
  {
    name: 'Grocery Tracker', slug: 'grocery-tracker', category: 'Independent', attribution: 'Independent software development',
    summary: 'Personal grocery management application.', technicalDescription: 'React and Firebase personal development project. Detailed implemented capabilities have not yet been recorded.', technologies: ['React', 'Firebase'], status: 'Early-stage development', capabilities: [],
  },
  {
    name: 'Violet Lane', slug: 'violet-lane', category: 'Independent', attribution: 'Independent software development',
    summary: 'Private messaging and shared planning application.', technicalDescription: 'Development-stage personal software product with written notes, voice notes and collaborative planning. A future public release is possible.', technologies: [], status: 'Development stage', capabilities: ['Written notes', 'Voice notes', 'Collaborative planning'],
  },
  {
    name: 'Optiform Nutrition', slug: 'optiform-nutrition', category: 'Commercial', attribution: 'Torvanta Global',
    summary: 'Full-stack fitness and nutrition application.', technicalDescription: 'React application with Firebase Hosting and Supabase backend architecture. Backend migration and further functionality are under development.', technologies: ['React', 'Firebase Hosting', 'Supabase'], status: 'Active development', capabilities: ['Workout workflows', 'Nutrition workflows', 'Related athlete workflows'],
  },
  {
    name: 'CorePOS', slug: 'corepos', category: 'Commercial', attribution: 'Torvanta Global',
    summary: 'Reusable point-of-sale and business management platform.', technicalDescription: 'Electron and React product derived from The Supplement Hub reference implementation.', technologies: ['Electron', 'React'], status: 'Under product development', capabilities: ['Point-of-sale', 'Inventory', 'Sales', 'Business management'],
  },
  {
    name: 'The Supplement Hub', slug: 'the-supplement-hub', category: 'Commercial', attribution: 'Torvanta Global',
    summary: 'Commercial stock, sales and branch-management application.', technicalDescription: 'Electron and React application delivered to the client according to the owner. Maintenance is paused pending client feedback. Adoption and production success have not been independently verified.', technologies: ['Electron', 'React'], status: 'Owner-reported delivery; maintenance paused', capabilities: ['Stock management', 'Sales management', 'Branch management'],
  },
  {
    name: 'MediRite Returns Automation', slug: 'medirite-returns-automation', category: 'Commercial', attribution: 'Torvanta Global',
    summary: 'Desktop document-processing and returns automation application.', technicalDescription: 'Electron desktop application with Python document-processing integration.', technologies: ['Electron', 'Python'], status: 'Development status not recorded', capabilities: ['PDF matching and merging', 'Excel workbook generation', 'Validation', 'Reporting'],
  },
  {
    name: 'Client Website Template', slug: 'client-website-template', category: 'Commercial', attribution: 'Torvanta Global',
    summary: 'Reusable business website framework.', technicalDescription: 'React and Vite framework with configurable content and existing development preview controls. A dedicated demonstration deployment is not yet available.', technologies: ['React', 'Vite'], status: 'Reusable framework; demonstration pending', capabilities: ['15 business presets', 'Seven visual themes', 'Configurable content', 'Development preview controls'],
  },
  {
    name: 'Torvanta Global Website', slug: 'torvanta-global-website', category: 'Commercial', attribution: 'Torvanta Global',
    summary: 'Corporate website and business platform.', technicalDescription: 'React and Vite platform using Three.js, GSAP, Cloudflare and supporting hosted infrastructure.', technologies: ['React', 'Vite', 'Three.js', 'GSAP', 'Cloudflare'], status: 'Public website', capabilities: ['Corporate website and business platform'], liveUrl: 'https://torvantaglobal.com',
  },
  {
    name: 'LD Lalla Graphic Designs', slug: 'ld-lalla-graphic-designs', category: 'Commercial', attribution: 'Torvanta Global',
    summary: 'Bilingual business, portfolio and quotation website.', technicalDescription: 'React, Vite and React Router website under active client development.', technologies: ['React', 'Vite', 'React Router'], status: 'Active client development', capabilities: ['Bilingual business content', 'Portfolio', 'Quotation workflows'],
  },
  {
    name: 'ITCA Data Capture', slug: 'itca-data-capture', category: 'Institutional', attribution: 'IT Certification Academy',
    summary: 'Employer-requested business data collection and administration application.', technicalDescription: 'Database-backed application supporting public collection workflows and authenticated staff administration. No operational data or staff-only interfaces are linked.', technologies: [], status: 'Development status not recorded', capabilities: ['Public collection workflows', 'Staff authentication', 'Database-backed records', 'Management tools', 'Reporting exports'],
  },
]
