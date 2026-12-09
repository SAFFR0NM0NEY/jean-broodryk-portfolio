export interface ExpertiseCategory { id: string; title: string; items: readonly string[]; note?: string }

export const expertiseCategories: readonly ExpertiseCategory[] = [
  {
    "id": "expertise-0",
    "title": "Programming languages and web technologies",
    "items": [
      "Python",
      "JavaScript",
      "TypeScript",
      "SQL",
      "HTML",
      "CSS",
      "Java",
      "C#",
      "C++",
      "PowerShell",
      "Bash",
      "JSON",
      "XML",
      "Rust — code comprehension, with limited implementation experience."
    ],
    "note": "Python, JavaScript, TypeScript, SQL, HTML and CSS are primary competencies. Java, C#, C++, PowerShell, Bash, JSON and XML are additional practical competencies. Rust is foundational familiarity: code comprehension with limited implementation experience."
  },
  {
    "id": "expertise-1",
    "title": "Web and full-stack development",
    "items": [
      "React",
      "Vite",
      "React Router",
      "Node.js",
      "REST API development",
      "Third-party API integration",
      "Frontend development",
      "Backend development",
      "Responsive web design",
      "UI/UX design",
      "Web accessibility",
      "Performance optimisation",
      "Web application testing",
      "Search engine optimisation"
    ]
  },
  {
    "id": "expertise-2",
    "title": "Desktop and .NET development",
    "items": [
      ".NET",
      "ASP.NET Core",
      "ASP.NET Core Web API",
      "Electron",
      "Windows Forms",
      "JavaFX",
      "WPF and XAML",
      "Blazor and Razor",
      "Local data persistence",
      "Event-driven programming",
      "Asynchronous programming",
      "Background task management",
      "Multithreading and concurrency",
      "Application packaging",
      "Desktop application testing and recovery",
      "Entity Framework Core",
      "ADO.NET",
      "Dependency injection"
    ],
    "note": "JavaFX, WPF, Blazor, Entity Framework Core, ADO.NET and dependency injection are developing framework-specific competencies."
  },
  {
    "id": "expertise-3",
    "title": "Database engineering",
    "items": [
      "Microsoft SQL Server",
      "Azure SQL Database",
      "PostgreSQL",
      "MySQL and MariaDB",
      "SQLite",
      "Firebase Cloud Firestore",
      "Firebase Realtime Database",
      "Supabase",
      "Database modelling and normalisation",
      "NoSQL architecture",
      "Database migrations",
      "Transactions and concurrency",
      "Indexing and query optimisation",
      "Triggers, constraints and database functions",
      "Database security and Row-Level Security",
      "Data integrity and validation",
      "Backup and disaster recovery"
    ]
  },
  {
    "id": "expertise-4",
    "title": "Cloud computing",
    "items": [
      "Azure App Service",
      "Azure Functions",
      "Azure Virtual Machines",
      "Azure Storage",
      "Microsoft Entra ID",
      "Azure Key Vault",
      "Azure Monitor",
      "Application Insights",
      "Azure Resource Manager and Bicep",
      "Amazon Web Services",
      "AWS EC2, S3, Lambda and IAM",
      "Firebase",
      "Supabase",
      "Cloudflare",
      "Cloud architecture",
      "Serverless computing",
      "Cloud networking",
      "Identity and access management",
      "Availability and redundancy",
      "Cloud migration",
      "Cloud cost management"
    ],
    "note": "Microsoft Azure is the primary cloud specialisation. Google Cloud Platform: theoretical familiarity rather than established deployment experience."
  },
  {
    "id": "expertise-5",
    "title": "DevOps and development infrastructure",
    "items": [
      "Git",
      "GitHub",
      "GitHub Actions",
      "Azure DevOps",
      "Azure Pipelines",
      "Infrastructure as Code",
      "CI/CD",
      "Automated testing pipelines",
      "Release and artifact management",
      "Terraform",
      "Kubernetes",
      "Docker and Docker Compose",
      "Environment and dependency management",
      "Deployment strategies",
      "Monitoring and logging",
      "DevSecOps",
      "Rollback and recovery"
    ],
    "note": "Docker and Docker Compose are developing practical competencies."
  },
  {
    "id": "expertise-6",
    "title": "Software architecture and engineering",
    "items": [
      "Requirements analysis",
      "Technical feasibility assessment",
      "Software specifications",
      "Technology evaluation",
      "Modular and layered architecture",
      "Client-server systems",
      "Distributed systems",
      "Microservices concepts",
      "Event-driven architecture",
      "Object-oriented programming",
      "Functional programming",
      "SOLID principles",
      "Software design patterns",
      "Data structures and algorithms",
      "Reliability and fault tolerance",
      "Scalability and maintainability",
      "Testing strategy",
      "Technical documentation",
      "Requirements traceability",
      "Software development lifecycle"
    ]
  },
  {
    "id": "expertise-7",
    "title": "Artificial intelligence and machine learning",
    "items": [
      "Machine learning fundamentals",
      "TensorFlow",
      "Keras",
      "Scikit-learn",
      "NumPy",
      "Pandas",
      "Dataset preparation",
      "Feature engineering",
      "Model training and evaluation",
      "Model deployment and monitoring",
      "Generative AI",
      "Large language models",
      "Prompt engineering",
      "AI-assisted software development",
      "AI integration",
      "Responsible AI"
    ],
    "note": "Developing AI and machine learning competencies."
  },
  {
    "id": "expertise-8",
    "title": "Cybersecurity",
    "items": [
      "Secure software development",
      "Authentication and authorisation",
      "Role-based access control",
      "API security",
      "Input validation",
      "Security testing",
      "Threat modelling",
      "Risk assessment",
      "Network and endpoint security",
      "Data protection and privacy",
      "Security monitoring"
    ],
    "note": "Cybersecurity is a supporting technical competency."
  },
  {
    "id": "expertise-9",
    "title": "IT infrastructure",
    "items": [
      "Windows administration",
      "Linux administration",
      "Physical server infrastructure",
      "Computer hardware maintenance",
      "Networking and wireless infrastructure",
      "Virtualisation",
      "Hyper-V, VMware and VirtualBox",
      "Windows Subsystem for Linux",
      "Active Directory and Group Policy",
      "Storage and RAID",
      "Backup and disaster recovery",
      "Business continuity",
      "Incident management",
      "Technical troubleshooting"
    ]
  },
  {
    "id": "expertise-10",
    "title": "Professional competencies",
    "items": [
      "Project planning and management",
      "Product development and roadmapping",
      "Business requirements analysis",
      "Commercial software development",
      "Technical leadership",
      "Client communication",
      "Technical documentation",
      "Quality assurance",
      "Independent research",
      "Analytical thinking and problem-solving"
    ]
  }
]
