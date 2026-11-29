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
      "Computer Programming",
      "Foundations of Computing",
      "Discrete Mathematics & Statistics",
      "Software Design & Implementation",
      "System & Software Tools",
      "Data Structures & Algorithms",
      "Hardware/Software Interface",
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
];

export const TECHNICAL_SKILLS: SkillCategory[] = [
  {
    label: "Languages",
    items: ["C#", "TypeScript", "JavaScript", "Python", "SQL", "Dart"],
  },
  {
    label: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "Vite", "HTML / CSS"],
  },
  {
    label: "Backend & Cloud",
    items: [".NET", "Node.js", "REST APIs", "Azure", "PostgreSQL", "Docker"],
  },
  {
    label: "Tools & Practices",
    items: [
      "Git",
      "GitHub Actions",
      "CI/CD",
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
          "Proposed and prototyped a full-stack shopping planner and assistant that helps members plan events and build Costco shopping lists.",
        tech: ["React", "Node.js", "PostgreSQL"],
      },
    ],
  },
];

export const RESUME_PROJECT_IDS: readonly string[] = [];

export function selectResumeProjects(
  allProjects: readonly ProjectItem[],
  selectedIds: readonly string[]
): ProjectItem[] {
  if (RESUME_PROJECT_IDS.length === 0) {
    return [...allProjects];
  }

  const allowed = new Set(selectedIds);
  const byId = new Map(allProjects.map((project) => [project.id, project]));

  const ordered: ProjectItem[] = [];
  for (const id of allowed) {
    const match = byId.get(id);
    if (match) {
      ordered.push(match);
    }
  }
  return ordered;
}