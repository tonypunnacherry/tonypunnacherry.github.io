import type { ProjectItem } from "@/components/Projects";

export type ResumeLinkKind = "email" | "github" | "linkedin" | "website";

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
  summary: string;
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
  location: "Renton, WA",
  summary:
    "Full-stack software engineer building cloud, AI, and data solutions.",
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
    items: ["React", "Next.js", "Tailwind CSS", "Vite", "HTML / CSS"],
  },
  {
    label: "Backend & Cloud",
    items: [".NET", "Node.js", "REST APIs", "Azure", "Cosmos DB", "Terraform", "PostgreSQL", "Docker", "Kubernetes", "GCP"],
  },
  {
    label: "Tools & Practices",
    items: [
      "Git",
      "GitHub Actions",
      "Azure DevOps Pipelines",
      "Linux",
      "Unit & Integration Testing",
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "costco-it",
    role: "Software Engineer",
    company: "Costco IT — Membership",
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
          text: "Develop and maintain full-stack membership services and internal web applications using ",
        },
        { text: ".NET function apps", highlight: "underline" },
        {
          text: ". Solutions use Azure Cosmos DB, Blob Storage, Event Hubs, Service Bus, Synapse, and more.",
        },
      ],
      [
        {
          text: "Collaborate with product managers, QA, and cross-functional engineering teams to ship ",
        },
        { text: "reliable releases on Azure", highlight: "highlight" },
        { text: "." },
      ],
      [
        {
          text: "Improve code maintainability and test coverage across backend APIs and frontend workflows.",
        },
      ],
    ],
    projects: [
      {
        name: "Membership Invoicing",
        summary:
          "Built an end-to-end invoicing data pipeline in Azure Synapse. Paper and digital invoices for both USA and CAN. Developed invoice history and reinvoicing reminders.",
        tech: ["C#", ".NET", "Python", "Azure Synapse", "Cosmos DB"],
      },
      {
        name: "Loyalty Cards for 40+ Year Members",
        summary:
          "Architected and built an end-to-end data pipeline in Azure Synapse for gathering 40+ year member data, including photos from blob storage, and orchestrating transmission to printing and mailing vendors.",
        tech: ["Python", "Azure Synapse", "Azure Blob Storage"],
      },
      {
        name: "Test Automation Initiative",
        summary:
          "Prior to joining, the team was behind on test automation and was relying on manual testing workflows. Built a maintainable automation test pattern for the team and integrated into our CI/CD workflows.",
        tech: ["C#", ".NET", "xUnit v3", "Azure Pipelines"],
      },
      {
        name: "Tolerant Data Reader",
        summary:
          "Since we were using Cosmos DB and had data quality issues, I built a tolerant data reader for our support tool to help identify schema errors and data corrections for a single account, using a custom deserialization technique.",
        tech: ["C#", ".NET", "JsonSchema.Net"],
      },
      {
        name: "Code De-Duplication Initiative",
        summary:
          "Prior to joining, our code has a lot of duplicate code and outdated .NET patterns. Developed common packages that standardizes our code practices, and implemented a code first schema generation approach for our data models.",
        tech: ["C#", ".NET", "System.Text.Json"],
      },
      {
        name: "Containerization and ApigeeX Migration",
        summary:
          "Made contributions to our initiatives to containerize our applications, prepare our applications to onboard to the enterprise ApigeeX solution, and modernize some of our function apps to use the Isolated Worker Model or .NET 10 Minimal API framework.",
        tech: ["C#", ".NET", "Azure Function Apps", "ApigeeX"],
      },
    ],
  },
  {
    id: "previous-role",
    role: "Software Engineering Intern",
    company: "Costco IT — Membership",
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
        name: "Membership Service Modernization",
        summary:
          "Built typed service endpoints and frontend workflows to streamline member account operations and reduce manual support steps. Engaged in the SDLC and deployed code changes into production.",
        tech: ["C#", ".NET", "React", "TypeScript", "Azure"],
      },
      {
        name: "Costco Personal Shopping Assistant",
        summary:
          "Proposed and prototyped a full-stack shopping planner and assistant that helps members plan events and build Costco shopping lists. The prototype and idea was pitched to the Costco CIO and VPs.",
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