export interface Certification { id: string; name: string; group: string; provider: string; exam?: string; awarded: string; expires: string | null; verificationUrl?: string }

export const certifications: readonly Certification[] = [
  {
    "id": "credential-1",
    "name": "Microsoft Certified: Azure Developer Associate",
    "group": "Microsoft Cloud and DevOps",
    "provider": "Microsoft",
    "exam": "AZ-204",
    "awarded": "2025-08-08",
    "expires": "2027-08-09"
  },
  {
    "id": "credential-2",
    "name": "Microsoft Certified: DevOps Engineer Expert",
    "group": "Microsoft Cloud and DevOps",
    "provider": "Microsoft",
    "exam": "AZ-400",
    "awarded": "2025-09-25",
    "expires": "2027-09-26"
  },
  {
    "id": "credential-3",
    "name": "Microsoft Certified: Azure Database Administrator Associate",
    "group": "Microsoft Cloud and DevOps",
    "provider": "Microsoft",
    "exam": "DP-300",
    "awarded": "2025-12-04",
    "expires": "2027-12-05"
  },
  {
    "id": "credential-4",
    "name": "Microsoft Certified: Azure Data Fundamentals",
    "group": "Microsoft Cloud and DevOps",
    "provider": "Microsoft",
    "exam": "DP-900",
    "awarded": "2025-11-25",
    "expires": null
  },
  {
    "id": "credential-5",
    "name": "Information Technology Specialist — Python",
    "group": "Programming",
    "provider": "Certiport",
    "awarded": "2025-07-14",
    "expires": "2030-07-14"
  },
  {
    "id": "credential-6",
    "name": "Microsoft Office Specialist Associate",
    "group": "Microsoft Office Specialist — Microsoft 365 Apps",
    "provider": "Microsoft",
    "awarded": "2025-11-26",
    "expires": "2030-11-26"
  },
  {
    "id": "credential-7",
    "name": "Excel Associate",
    "group": "Microsoft Office Specialist — Microsoft 365 Apps",
    "provider": "Microsoft",
    "awarded": "2025-11-17",
    "expires": "2030-11-17"
  },
  {
    "id": "credential-8",
    "name": "Word Associate",
    "group": "Microsoft Office Specialist — Microsoft 365 Apps",
    "provider": "Microsoft",
    "awarded": "2025-11-25",
    "expires": "2030-11-25"
  },
  {
    "id": "credential-9",
    "name": "PowerPoint Associate",
    "group": "Microsoft Office Specialist — Microsoft 365 Apps",
    "provider": "Microsoft",
    "awarded": "2025-11-26",
    "expires": "2030-11-26"
  },
  {
    "id": "credential-10",
    "name": "AI+ Foundation",
    "group": "AI CERTs",
    "provider": "AI CERTs",
    "awarded": "2026-06-22",
    "expires": "2027-06-21"
  },
  {
    "id": "credential-11",
    "name": "AI+ Business Intelligence Practitioner",
    "group": "AI CERTs",
    "provider": "AI CERTs",
    "awarded": "2026-12-03",
    "expires": "2027-12-02"
  },
  {
    "id": "credential-12",
    "name": "AI+ Cloud Practitioner",
    "group": "AI CERTs",
    "provider": "AI CERTs",
    "awarded": "2026-12-03",
    "expires": "2027-12-02"
  },
  {
    "id": "credential-13",
    "name": "AI+ Ethical Hacker Practitioner",
    "group": "AI CERTs",
    "provider": "AI CERTs",
    "awarded": "2026-12-09",
    "expires": "2027-12-08"
  },
  {
    "id": "credential-14",
    "name": "AI+ Executive Fundamentals",
    "group": "AI CERTs",
    "provider": "AI CERTs",
    "awarded": "2026-12-09",
    "expires": "2027-12-08"
  }
]
