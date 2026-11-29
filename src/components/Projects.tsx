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
  description: string;
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  /** Controls whether this project is included in the default resume/PDF subset. Defaults to true. */
  resumeIncluded?: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "cherrybook",
    title: "CherryBook",
    status: "In Progress",
    description:
      "A declarative no-code layout studio and data engine designed to be a one stop shop to build any digital artifact, from a single page application to a simple slide deck.",
    stack: ["React", "TypeScript", "Zustand", "Tailwind CSS"],
    repoUrl: "https://github.com",
    resumeIncluded: true,
  },
  {
    id: "focus-husky",
    title: "Focus Husky",
    status: "Completed",
    description:
      "A gamified study tool that provides a virtual pet, designed to keep students on track with managing their assignments and administrative tasks.",
    stack: ["TypeScript", "Electron"],
    repoUrl: "https://github.com",
    resumeIncluded: false,
  },
  {
    id: "seattle-transit-sim",
    title: "3D Driving & Transit Simulator",
    status: "Live",
    description:
      "Browser-based 3D simulation exploring real streets, elevation, and transit corridors using real-world map and elevation data.",
    stack: ["Three.js", "AWS Open Data", "Overpass API"],
    liveUrl: "https://github.com",
    resumeIncluded: true,
  },
  {
    id: "autoblade",
    title: "AutoBlade",
    status: "In Progress",
    description:
      "A stateful dependency injection library that brings source generated design patterns and data persistence levels to stateful Java applications.",
    stack: ["Java", "Dagger"],
    repoUrl: "https://github.com",
    resumeIncluded: false,
  },
  {
    id: "learntek",
    title: "LearnTek",
    status: "In Progress",
    description:
      "A learning platformed designed to streamline concept mapping, building knowledge trees, and learning management. Planned to include training modes for human study and AI agents.",
    stack: ["TypeScript"],
    repoUrl: "https://github.com",
    resumeIncluded: false,
  },
  {
    id: "modhunt",
    title: "Modhunt",
    status: "Completed",
    description:
      "A complex Minecraft mod that orchestrates the classic game of Manhunt. The mod automatically manages the game on any server with just a few commands.",
    stack: ["Java", "Dagger", "Fabric"],
    repoUrl: "#",
    resumeIncluded: false,
  },
  {
    id: "dream-journal",
    title: "AI Dream Journal",
    status: "Completed",
    description:
      "A hackathon project that helps users maintain a journal of their dreams. It uses Amazon Bedrock for AI dream analysis and image generation, to enhance the journaling experience.",
    stack: ["Svelte", "TypeScript", "Amazon Bedrock"],
    repoUrl: "#",
    resumeIncluded: false,
  },
  {
    id: "mobilify",
    title: "Mobilify",
    status: "Completed",
    description:
      "• Built an inclusive travel and community platform designed to eliminate accessibility barriers for individuals with physical, sensory, and cognitive disabilities.",
    stack: ["Vue", "Google Maps API"],
    repoUrl: "#",
    resumeIncluded: false,
  },
  {
    id: "pizza-launcher",
    title: "Pizza Launcher",
    status: "In Progress",
    description:
      "Custom desktop Minecraft launcher supporting vanilla and Fabric mod loaders with automated asset syncing and JVM launch management.",
    stack: ["Dart", "Flutter", "Desktop"],
    repoUrl: "https://github.com",
    resumeIncluded: true,
  },
  {
    id: "tetris",
    title: "Tetris",
    status: "Completed",
    description:
      "An attempt to build a browser version of Tetris in just a couple of hours, without AI agent assistance.",
    stack: ["JavaScript"],
    repoUrl: "#",
    resumeIncluded: false,
  },
  {
    id: "dmsg",
    title: "DMSG Generator",
    status: "Completed",
    description:
      "This application is designed to analyze the effectiveness of mutation testing by building a Dynamic Mutant Subsumption Graph (DMSG) from a set of test results.",
    stack: ["Python"],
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