import type { ProjectItem } from "@/components/Projects";

export type ResumeLinkKind = "email" | "phone" | "linkedin" | "website";

export interface ResumeLink {
  label: string;
  displayText: string;
  href: string;
  kind: ResumeLinkKind;
}

export interface ResumeHeaderInfo {
  name: string;
  title: string;
  location: string;
  summary: string;
  links: ResumeLink[];
}

export interface EducationItem {
  id: string;
  school: string;
  degree: string;
  location: string;
  period: string;
  coursework?: string[];
}

export interface SkillCategory {
  label: string;
  items: string[];
}

export interface JobProject {
  name: string;
  summary?: string;
  bullets?: string[];
  tech: string[];
}

export interface ImpactMetric {
  value: number;
  label: string;
  detail: string;
}

export type HighlightAction = "highlight" | "underline" | "box";

export interface HighlightSegment {
  text: string;
  highlight?: HighlightAction;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  isCurrent?: boolean;
  pageBreakBeforeInPrint?: boolean;
  metrics?: ImpactMetric[];
  highlights: HighlightSegment[][];
  projects: JobProject[];
}

export const RESUME_SPACING = {
  // Space between major top-level sections (Education, Skills, Experience, Projects)
  sectionGap: "space-y-7 print:space-y-4",
  // Space between heading and section body
  sectionHeaderToBody: "space-y-2.5 print:space-y-1.5",
  // Space between jobs or major cards
  itemGap: "space-y-6 print:space-y-3.5",
  // Space before a new top-level section in print
  majorSectionBreakPrint: "print:mt-4",
} as const;

export const RESUME_ACCENT = "#0f3d4c";
export const RESUME_ACCENT_MUTED = "#334155";
export const RESUME_HIGHLIGHT_BG = "rgba(15, 61, 76, 0.14)";
export const RESUME_CARD_GLOW = "rgba(15, 61, 76, 0.1)";

export const RESUME_HEADER: ResumeHeaderInfo = {
  name: "Tony Punnacherry",
  title: "Software Engineer",
  location: "Issaquah, WA",
  summary:
    "Full-stack software engineer building cloud, data, and AI solutions.",
  links: [
    {
      label: "Email",
      displayText: "punnacherry.tony@gmail.com",
      href: "mailto:punnacherry.tony@gmail.com",
      kind: "email",
    },
    {
      label: "Portfolio",
      displayText: "tonypunnacherry.github.io",
      href: "https://tonypunnacherry.github.io/",
      kind: "website",
    },
    {
      label: "Phone",
      displayText: "+1 (425) 577-2034",
      href: "tel:+14255772034",
      kind: "phone",
    },
    {
      label: "LinkedIn",
      displayText: "linkedin.com/in/tony-punnacherry/",
      href: "https://www.linkedin.com/in/tony-punnacherry/",
      kind: "linkedin",
    },
  ],
};

export const EDUCATION: EducationItem[] = [
  {
    id: "university",
    school: "University of Washington",
    degree: "B.S. Computer Science (Paul G. Allen School)",
    location: "Seattle, WA",
    period: "2023 — 2025",
    coursework: [
      "Foundations of Computing",
      "Discrete Mathematics & Statistics",
      "Software Design & Implementation",
      "System & Software Tools",
      "Data Structures & Algorithms",
      "Database Internals",
      "Deep Learning & Artificial Intelligence",
      "Computer Security",
    ],
  },
];

export const PROFESSIONAL_SKILLS: string[] = [
  "Cross-Functional Collaboration",
  "System Design & Architecture",
  "Technical Documentation",
  "Agile / Scrum Delivery",
  "Code Review & Mentorship",
  "Root-Cause Debugging",
  "Test-Driven Development",
];

export const TECHNICAL_SKILLS: SkillCategory[] = [
  {
    label: "Languages",
    items: ["C#", "TypeScript", "JavaScript", "Python", "Java", "SQL", "Dart"],
  },
  {
    label: "Frontend",
    items: ["React", "Next.js", "Vite", "Angular", "HTML / CSS"],
  },
  {
    label: "Backend and Cloud",
    items: [".NET", "Node.js", "REST APIs", "Azure", "Cosmos DB", "Terraform", "OpenAPI", "Dynatrace", "PostgreSQL", "Docker", "Kubernetes", "GCP"],
  },
  {
    label: "Tools",
    items: [
      "Git",
      "GitHub Actions",
      "Azure DevOps",
      "Linux",
      "WSL",
      "GitHub Copilot",
      "Gemini",
      "Google Suite",
      "Confluence",
      "Service Now",
      "LucidChart"
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "costco-it",
    role: "Software Engineer",
    company: "Costco IT — Global Membership",
    location: "Issaquah, WA",
    period: "Jun 2025 — Present",
    isCurrent: true,
    metrics: [
      { value: 117, label: "User Stories", detail: "Released globally" },
      { value: 70, label: "Critical Bug Fixes", detail: "Production stability" },
      { value: 81, label: "Tasks Completed", detail: "Administrative" },
    ],
    highlights: [
      [
        {
          text: "Developed and maintained full-stack membership services and internal web applications using ",
        },
        { text: ".NET function apps", highlight: "underline" },
        {
          text: ". Solutions use Azure Cosmos DB, Blob Storage, Event Hubs, Service Bus, Synapse, and more.",
        },
      ],
      [
        {
          text: "Collaborated with PO, QA, and engineering teams to design, develop and implement features and manage releases.",
        },
      ],
      [
        {
          text: "Improved code maintainability and test coverage across backend APIs and frontend workflows.",
        },
      ],
    ],
    projects: [
      {
        name: "Membership Invoicing",
        bullets: [
          "Engineered an end-to-end Azure Synapse data pipeline processing paper and digital invoices across US and Canadian markets.",
          "Implemented automated invoice history tracking and reinvoicing notifications in Cosmos DB.",
        ],
        tech: ["C#", ".NET", "Python", "Azure Synapse", "Cosmos DB"],
      },
      {
        name: "Loyalty Cards for 40+ Year Members",
        bullets: [
          "Architected and implemented an Azure Synapse pipeline gathering 40+ year Costco members for loyalty cards.",
          "Automated member photo retrieval from Azure Blob Storage and orchestrated secure file transmission to print and mail vendors.",
        ],
        tech: ["Python", "Azure Synapse", "Azure Blob Storage"],
      },
      {
        name: "Test Automation Initiative",
        bullets: [
          "Designed and implemented a scalable xUnit v3 test automation framework, eliminating reliance on manual regression workflows.",
          "Integrated automated test suites into Azure Pipelines CI/CD workflows, accelerating release cycles and code quality.",
        ],
        tech: ["C#", ".NET", "xUnit v3", "Azure Pipelines"],
      },
      {
        name: "Tolerant Data Reader",
        bullets: [
          "Built a fault-tolerant JSON deserializer and schema validator for internal support tooling to inspect malformed Cosmos DB records.",
          "Accelerated single-account troubleshooting by surfacing exact schema errors and guiding targeted data corrections.",
        ],
        tech: ["C#", ".NET", "JsonSchema.Net"],
      },
      {
        name: "Code De-Duplication Initiative",
        bullets: [
          "Authored shared NuGet packages standardizing modern .NET patterns and eliminating duplicate logic across services.",
          "Implemented code-first JSON schema generation for core data models, enforcing contract consistency across teams.",
        ],
        tech: ["C#", ".NET", "System.Text.Json"],
      },
      {
        name: "Containerization and ApigeeX Migration",
        bullets: [
          "Containerized legacy services and configured API proxies to onboard applications onto the enterprise ApigeeX gateway.",
          "Migrated Azure Function Apps to the .NET Isolated Worker Model and .NET 10 Minimal APIs.",
        ],
        tech: ["C#", ".NET", "Azure Function Apps", "ApigeeX"],
      },
    ],
  },
  {
    id: "previous-role",
    role: "Software Engineering Intern",
    company: "Costco IT — Global Membership",
    location: "Issaquah, WA",
    period: "Jun 2024 — Sep 2024",
    pageBreakBeforeInPrint: true,
    metrics: [
      { value: 11, label: "User Stories", detail: "Released globally" },
      { value: 2, label: "Critical Bug Fixes", detail: "Production stability" },
      { value: 1, label: "Critical System Update", detail: "Shipped to production" },
    ],
    highlights: [
      [
        {
          text: "Engaged in all phases of the product development cycle and in-delivery pod Agile scrum ceremonies.",
        },
      ],
      [
        {
          text: "Presented accomplishments and pitched a full-stack app concept to the ",
        },
        { text: "Costco CIO and VPs", highlight: "highlight" },
        { text: "." },
      ],
    ],
    projects: [
      {
        name: "Global Membership Modernization",
        bullets: [
          "Developed backend service endpoints to streamline member account operations and minimize manual support tasks.",
          "Participated in all cycles of the SDLC and deployed multiple features into production.",
        ],
        tech: ["C#", ".NET", "React", "TypeScript", "Azure"],
      },
      {
        name: "Costco Personal Shopping Assistant",
        bullets: [
          "Proposed and prototyped a single page application enabling members to plan events and generate Costco shopping lists.",
          "Pitched the working prototype and product vision directly to the Costco CIO and CDS IT VPs.",
        ],
        tech: ["React", "Node.js", "PostgreSQL"],
      },
    ],
  },
];

export function selectResumeProjects(
  allProjects: readonly ProjectItem[]
): ProjectItem[] {
  return allProjects.filter((project) => project.resumeIncluded ?? true);
}

export type CertificationVendor = "microsoft" | "google" | "github";

export type CertificationStatus = "completed" | "in-progress";

export interface CertificationItem {
  id: string;
  title: string;
  code?: string;
  issuer: string;
  vendor: CertificationVendor;
  /** Defaults to "completed" when omitted */
  status?: CertificationStatus;
  issuedDate?: string;
  /** Optional target date when status is "in-progress" */
  expectedDate?: string;
  expiresDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  badgeImageUrl?: string;
}


export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "github-copilot",
    title: "GitHub Copilot",
    code: "GH-300",
    issuer: "Microsoft",
    vendor: "github",
    status: "completed",
    issuedDate: "Nov 2026",
    expiresDate: "Nov 2028",
    credentialId: "F0E8B42925686915",
    credentialUrl: "https://learn.microsoft.com/en-us/users/tonypunnacherry-4728/credentials/f0e8b42925686915",
    badgeImageUrl: "https://learn.microsoft.com/en-us/media/learn/certification/badges/github-copilot.svg",
  },
  {
    id: "ms-azure-dev",
    title: "Microsoft Certified: Azure Developer Associate",
    code: "AZ-204",
    issuer: "Microsoft",
    vendor: "microsoft",
    status: "completed",
    issuedDate: "Jul 2026",
    expiresDate: "Jul 2027",
    credentialId: "D81AC435DA072FEE",
    badgeImageUrl: "https://images.credly.com/images/63316b60-f62d-4e51-aacc-c23cb850089c/twitter_thumb_201604_azure-developer-associate-600x600.png",
    credentialUrl: "https://learn.microsoft.com/en-us/users/tonypunnacherry-4728/credentials/d81ac435da072fee",
  },
  {
    id: "gcp-genai-leader",
    title: "Generative AI Leader",
    issuer: "Google",
    vendor: "google",
    status: "completed",
    issuedDate: "Mar 2026",
    credentialId: "b8e559f81af74dfc87ba607c21337fab",
    credentialUrl: "https://www.credly.com/badges/5f364618-0651-43a3-9f34-2a6557b94bce/public_url",
    badgeImageUrl: "https://images.credly.com/images/ec23e41a-0f32-4a98-9c00-28925621b281/blob",
  },
  {
    id: "ms-azure-fundamentals",
    title: "Microsoft Certified: Azure Fundamentals",
    code: "AZ-900",
    issuer: "Microsoft",
    vendor: "microsoft",
    status: "completed",
    issuedDate: "Dec 2025",
    credentialId: "BB1ABEA02C11AB52",
    credentialUrl: "https://learn.microsoft.com/en-us/users/tonypunnacherry-4728/credentials/bb1abea02c11ab52",
    badgeImageUrl: "https://images.credly.com/images/be8fcaeb-c769-4858-b567-ffaaa73ce8cf/twitter_thumb_201604_image.png"
  },
  {
    id: "gcp-ace",
    title: "Associate Cloud Engineer",
    code: "ACE",
    issuer: "Google Cloud",
    vendor: "google",
    status: "in-progress",
    credentialUrl: "https://cloud.google.com/learn/certification/cloud-engineer",
    badgeImageUrl: "https://images.credly.com/images/08096465-cbfc-4c3e-93e5-93c5aa61f23e/image.png",
  },
];