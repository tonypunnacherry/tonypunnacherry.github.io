import { ArrowUpRightIcon } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { Highlighter } from "@/components/ui/highlighter";
import {
  InteractiveIconGlobe,
  type GlobeIconItem,
} from "@/components/InteractiveIconGlobe";
import { Button } from "@/components/ui/button";
import { SEASON_THEMES, type Season } from "@/lib/season";
import type { TabId } from "@/components/NavbarDock";

interface OverviewTabProps {
  season: Season;
  onNavigate: (tab: TabId) => void;
}

const GLOBE_ITEMS: GlobeIconItem[] = [
  { id: "ts", label: "TypeScript", src: "https://cdn.simpleicons.org/typescript/typescript" },
  { id: "js", label: "JavaScript", src: "https://cdn.simpleicons.org/javascript/javascript" },
  { id: "react", label: "React", src: "https://cdn.simpleicons.org/react/react" },
  { id: "next", label: "Next.js", src: "https://cdn.simpleicons.org/nextdotjs/nextdotjs" },
  { id: "tailwind", label: "Tailwind CSS", src: "https://cdn.simpleicons.org/tailwindcss/tailwindcss" },
  { id: "node", label: "Node.js", src: "https://cdn.simpleicons.org/nodedotjs/nodedotjs" },
  { id: "python", label: "Python", src: "https://cdn.simpleicons.org/python/python" },
  { id: "dotnet", label: ".NET", src: "https://cdn.simpleicons.org/dotnet/dotnet" },
  { id: "spring", label: "Spring", src: "https://cdn.simpleicons.org/spring/spring" },
  { id: "pg", label: "PostgreSQL", src: "https://cdn.simpleicons.org/postgresql/postgresql" },
  { id: "docker", label: "Docker", src: "https://cdn.simpleicons.org/docker/docker" },
  { id: "git", label: "Git", src: "https://cdn.simpleicons.org/git/git" },
  { id: "github", label: "GitHub", src: "https://cdn.simpleicons.org/github/github" },
  { id: "vite", label: "Vite", src: "https://cdn.simpleicons.org/vite/vite" },
  { id: "figma", label: "Figma", src: "https://cdn.simpleicons.org/figma/figma" },
  { id: "linux", label: "Linux", src: "https://cdn.simpleicons.org/linux/linux" },
];

const INTERESTS = [
  "Backend APIs, cloud infrastructure & automation",
  "Artificial intelligence, agents, and data analytics",
  "Interactive web UI & browser 3D graphics",
  "Declarative state & visual layout tooling",
  "Game development and modding",
];

const SKILL_GROUPS = [
  {
    label: "Languages",
    items: ["JS/TS", "HTML/CSS", "C#", "Python", "SQL", "Java"],
  },
  {
    label: "Frontend",
    items: ["React", "Next.js", "Vite"],
  },
  {
    label: "Backend",
    items: [".NET", "Node.js", "Spring Boot"],
  },
  {
    label: "Infrastructure",
    items: ["Azure", "Google Cloud", "Kubernetes", "Terraform", "Linux"]
  }
];

export function OverviewTab({ season, onNavigate }: OverviewTabProps) {
  const theme = SEASON_THEMES[season];

  return (
    <section className="space-y-10 pb-10">
      {/* Intro */}
      <div className="space-y-4">
        <BlurFade delay={0.05} inView>
          <p className="text-sm text-muted-foreground">
            Software Engineer • Renton, WA
          </p>
        </BlurFade>

        <BlurFade delay={0.12} inView>
          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
            Hi, I&apos;m{" "}
            <Highlighter
              action="underline"
              color={theme.particleColors[0]}
              strokeWidth={2.5}
            >
              Tony Punnacherry
            </Highlighter>
            .
          </h1>
        </BlurFade>

        <BlurFade delay={0.18} inView>
          <p className="max-w-2xl text-base leading-relaxed text-foreground/85 sm:text-lg">
            I am a full-time software engineer at Costco IT, working on global, backend Membership systems. On my own time, I build full-stack web apps, developer tools, and interactive
            interfaces.</p>
        </BlurFade>

        <BlurFade delay={0.24} inView>
          <div className="pt-1">
            <Button
              onClick={() => onNavigate("resume")}
              className="rounded-full px-5"
            >
              View My Resume
              <ArrowUpRightIcon className="ml-1.5 size-4" />
            </Button>
            <Button
              onClick={() => onNavigate("projects")}
              className="rounded-full px-5"
              variant="secondary"
            >
              See Projects
              <ArrowUpRightIcon className="ml-1.5 size-4" />
            </Button>
          </div>
        </BlurFade>
      </div>

      {/* Interests + Skills & Globe */}
      <BlurFade delay={0.3} inView>
        <div className="grid gap-6 rounded-2xl border border-border/70 bg-background/70 p-5 backdrop-blur-md sm:p-6 md:grid-cols-[1.2fr_0.8fr] md:items-center">
          <div className="space-y-6">
            {/* Key Interests */}
            <div className="space-y-2.5">
              <h2 className="text-sm font-semibold tracking-tight text-foreground">
                What I&apos;m Into
              </h2>
              <ul className="space-y-1.5 text-sm text-muted-foreground">
                {INTERESTS.map((interest) => (
                  <li key={interest} className="flex items-center gap-2.5">
                    <span className="size-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{interest}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Skills */}
            <div className="space-y-3">
              <h2 className="text-sm font-semibold tracking-tight text-foreground">
                I specialize in...
              </h2>
              <div className="space-y-2.5">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.label} className="flex flex-wrap items-center gap-1.5">
                    <span className="mr-1 text-xs font-medium text-muted-foreground">
                      {group.label}:
                    </span>
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-border/60 bg-muted/50 px-2 py-0.5 text-xs text-foreground/90"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive 3D Icon Globe */}
          <div className="relative mx-auto flex size-64 items-center justify-center overflow-hidden sm:size-72">
            <InteractiveIconGlobe items={GLOBE_ITEMS} radius={104} />
          </div>
        </div>
      </BlurFade>
    </section>
  );
}