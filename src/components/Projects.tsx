import { ArrowUpRightIcon, FolderGit2Icon } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { MagicCard } from "@/components/ui/magic-card";
import { SEASON_THEMES, type Season } from "@/lib/season";
import { RESUME_SPACING } from "@/lib/resume";
import { cn } from "cn";

interface ProjectsTabProps {
  season: Season;
}

export type ProjectStatus = "In Progress" | "Live" | "Completed" | "Archived";

export interface ProjectItem {
  id: string;
  title: string;
  status?: ProjectStatus;
  /** Short 1-line summary for portfolio cards */
  description: string;
  /** Action-oriented bullet points specifically for the resume/PDF */
  highlights?: string[];
  stack: string[];
  /** e.g., "2026" or "Jan 2026 – Mar 2026" */
  dateRange?: string;
  /** Optional role/context badge, e.g., "Hackathon Winner" or "Open Source" */
  context?: string;
  repoUrl?: string;
  liveUrl?: string;
  /** Controls whether this project is included in the default resume/PDF subset. Defaults to true. */
  resumeIncluded?: boolean;
  /** Controls display priority on the resume (lower numbers appear first) */
  resumeOrder?: number;
}


export const PROJECTS: ProjectItem[] = [
  {
    id: "cherrybook",
    title: "CherryBook",
    status: "In Progress",
    description:
      "A declarative no-code layout studio and data engine designed to be a one-stop shop for building any digital artifact, from a single-page application to a slide deck.",
    highlights: [
      "Architected a declarative no-code layout studio and reactive data engine supporting multi-format artifacts from SPAs to slide decks.",
      "Engineered modular client-side state and rendering pipelines using React, TypeScript, and Zustand.",
    ],
    stack: ["React", "TypeScript", "Zustand", "Tailwind CSS"],
    repoUrl: "https://github.com",
    resumeIncluded: true,
    resumeOrder: 1,
  },
  {
    id: "seattle-transit-sim",
    title: "3D Driving & Transit Simulator",
    status: "Live",
    description:
      "Browser-based 3D simulation exploring real streets, elevation, and transit corridors using real-world map and elevation data.",
    highlights: [
      "Built a browser-based 3D simulation rendering real-world street networks, terrain elevation, and transit corridors in Three.js.",
      "Integrated geospatial ingestion pipelines combining AWS Open Data elevation tiles with live road topology from the Overpass API.",
    ],
    stack: ["Three.js", "AWS Open Data", "Overpass API"],
    liveUrl: "https://github.com",
    resumeIncluded: true,
    resumeOrder: 2,
  },
  {
    id: "autoblade",
    title: "AutoBlade",
    status: "In Progress",
    description:
      "A stateful dependency injection library that brings source-generated design patterns and data persistence levels to stateful Java applications.",
    highlights: [
      "Engineered a stateful dependency injection library in Java and Dagger using compile-time source generation for boilerplate-free design patterns.",
      "Implemented configurable data persistence layers to manage object lifecycles across stateful Java applications.",
    ],
    stack: ["Java", "Dagger"],
    repoUrl: "https://github.com",
    resumeIncluded: true,
    resumeOrder: 3,
  },
  {
    id: "modhunt",
    title: "Modhunt",
    status: "Completed",
    description:
      "A complex Minecraft mod that orchestrates the classic game of Manhunt, automatically managing match state and server rules with minimal commands.",
    highlights: [
      "Architected an automated multiplayer game-state engine in Java, Dagger, and Fabric to orchestrate real-time server matches.",
    ],
    stack: ["Java", "Dagger", "Fabric"],
    repoUrl: "#",
    resumeIncluded: true,
    resumeOrder: 4,
  },
  {
    id: "focus-husky",
    title: "Focus Husky",
    status: "Completed",
    description:
      "A gamified study tool featuring a virtual pet companion to help students stay on track with assignments and administrative tasks.",
    highlights: [
      "Developed a cross-platform desktop productivity app in TypeScript and Electron featuring gamified task tracking and state persistence.",
    ],
    stack: ["TypeScript", "Electron"],
    repoUrl: "https://github.com",
    resumeIncluded: true,
    resumeOrder: 5,
  },
  {
    id: "dream-journal",
    title: "AI Dream Journal",
    status: "Completed",
    description:
      "A hackathon project that helps users maintain a journal of their dreams, using Amazon Bedrock for AI dream analysis and image generation.",
    highlights: [
      "Built an AI-powered journaling app integrating Amazon Bedrock for automated dream theme analysis and generative artwork.",
    ],
    stack: ["Svelte", "TypeScript", "Amazon Bedrock"],
    repoUrl: "#",
    // Flip to true if you want a balanced 6-card (3x2) grid + Amazon Bedrock AI coverage
    resumeIncluded: false,
    resumeOrder: 6,
  },
  // Remaining portfolio-only projects (resumeIncluded: false)
  {
    id: "pizza-launcher",
    title: "Pizza Launcher",
    status: "In Progress",
    description:
      "Custom desktop Minecraft launcher supporting vanilla and Fabric mod loaders with automated asset syncing and JVM launch management.",
    stack: ["Dart", "Flutter", "Desktop"],
    repoUrl: "https://github.com",
    resumeIncluded: false,
  },
  {
    id: "learntek",
    title: "LearnTek",
    status: "In Progress",
    description:
      "A learning platform designed to streamline concept mapping, knowledge trees, and learning management, with planned training modes for human study and AI agents.",
    stack: ["TypeScript"],
    repoUrl: "https://github.com",
    resumeIncluded: false,
  },
  {
    id: "mobilify",
    title: "Mobilify",
    status: "Completed",
    description:
      "An inclusive travel and community platform designed to eliminate accessibility barriers for individuals with physical, sensory, and cognitive disabilities.",
    stack: ["Vue", "Google Maps API"],
    repoUrl: "#",
    resumeIncluded: false,
  },
  {
    id: "dmsg",
    title: "DMSG Generator",
    status: "Completed",
    description:
      "An analysis tool that evaluates mutation testing effectiveness by constructing a Dynamic Mutant Subsumption Graph (DMSG) from test suite results.",
    stack: ["Python"],
    repoUrl: "#",
    resumeIncluded: false,
  },
  {
    id: "tetris",
    title: "Tetris",
    status: "Completed",
    description:
      "A lightweight browser implementation of Tetris built from scratch in vanilla JavaScript.",
    stack: ["JavaScript"],
    repoUrl: "#",
    resumeIncluded: false,
  },
];

const STATUS_STYLES: Record<ProjectStatus, string> = {
  "In Progress": "border-primary/35 bg-primary/10 text-primary",
  Live: "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  Completed: "border-border/70 bg-muted/60 text-muted-foreground",
  Archived: "border-border/50 bg-muted/30 text-muted-foreground/75",
};

export function ProjectsTab({ season }: ProjectsTabProps) {
  const theme = SEASON_THEMES[season];

  return (
    <section
        aria-labelledby="resume-projects-heading"
        className={cn("space-y-3 print:space-y-2", RESUME_SPACING.majorSectionBreakPrint)}
    >
      <div className="space-y-2">
        <BlurFade delay={0.05} inView>
          <div className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground">
            <FolderGit2Icon className="size-3.5 text-primary" />
            <span>Selected Work</span>
          </div>
        </BlurFade>

        <BlurFade delay={0.1} inView>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Projects
          </h1>
        </BlurFade>

        <BlurFade delay={0.16} inView>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            A list of in-progress and completed projects I am working on
          </p>
        </BlurFade>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {PROJECTS.map((project, index) => (
          <BlurFade key={project.id} delay={0.2 + index * 0.06} inView>
            <MagicCard
              gradientColor={`${theme.particleColors[0]}22`}
              gradientFrom={theme.particleColors[0]}
              gradientTo={theme.particleColors[1]}
              className="h-full rounded-2xl border border-border/70 bg-background/70 p-5 backdrop-blur-md"
            >
              <div className="flex h-full flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-base font-semibold tracking-tight sm:text-lg">
                        {project.title}
                      </h2>

                      {project.status && (
                        <span
                          className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium leading-none ${STATUS_STYLES[project.status]}`}
                        >
                          {project.status}
                        </span>
                      )}
                    </div>

                    <div className="flex shrink-0 items-center gap-2 pt-0.5">
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} source code`}
                          className="inline-flex items-center gap-0.5 text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
                        >
                          <span>Code</span>
                          <ArrowUpRightIcon className="size-3.5" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} live preview`}
                          className="inline-flex items-center gap-0.5 text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
                        >
                          <span>Live</span>
                          <ArrowUpRightIcon className="size-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border/60 bg-muted/50 px-2 py-0.5 text-xs text-foreground/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </MagicCard>
          </BlurFade>
        ))}
      </div>
    </section>
  );
}