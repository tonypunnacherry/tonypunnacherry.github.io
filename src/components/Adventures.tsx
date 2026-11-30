import {
  CameraIcon,
  CompassIcon,
  ConstructionIcon,
  Gamepad2Icon,
  MapPinIcon,
  MountainIcon,
  SparklesIcon,
} from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { Highlighter } from "@/components/ui/highlighter";
import { Button } from "@/components/ui/button";
import { SEASON_THEMES, type Season } from "@/lib/season";
import type { TabId } from "@/components/NavbarDock";

interface AdventuresTabProps {
  season: Season;
  onNavigate?: (tab: TabId) => void;
}

const SAMPLE_DISPATCHES = [
  {
    id: "pnw-golden-hour",
    tag: "Photography",
    date: "Coming Soon",
    location: "Mount Rainier, WA",
    title: "Chasing Golden Hour Above the Cloud Line",
    excerpt:
      "35mm film rolls, crisp alpine air, and testing out a new prime lens along the Skyline Trail before the fog rolled in.",
    gradient: "from-amber-500/25 via-orange-500/15 to-rose-500/25",
    icon: CameraIcon,
  },
  {
    id: "game-jam-notes",
    tag: "Side Quest",
    date: "Coming Soon",
    location: "Renton, WA",
    title: "48-Hour Shader & Modding Weekend Notes",
    excerpt:
      "Building custom procedural terrain shaders, breaking physics engines on purpose, and lessons learned from late-night builds.",
    gradient: "from-indigo-500/25 via-purple-500/15 to-pink-500/25",
    icon: Gamepad2Icon,
  },
  {
    id: "cascade-loop",
    tag: "Trail Log",
    date: "Coming Soon",
    location: "North Cascades, WA",
    title: "Weekend Detours & Roadside Espresso Stops",
    excerpt:
      "A running map of favorite Pacific Northwest overlooks, rainy-day coffee shops, and off-grid trailheads.",
    gradient: "from-emerald-500/25 via-teal-500/15 to-cyan-500/25",
    icon: MountainIcon,
  },
];

const FILM_ROLL_PLACEHOLDERS = [
  { label: "Frame 01 • Alpine Ridge", aspect: "aspect-[4/3]" },
  { label: "Frame 02 • Night Streetlights", aspect: "aspect-[4/3]" },
  { label: "Frame 03 • Puget Sound Ferry", aspect: "aspect-[4/3]" },
];

export function AdventuresTab({ season, onNavigate }: AdventuresTabProps) {
  const theme = SEASON_THEMES[season];

  return (
    <section className="space-y-8 pb-12">
      {/* Header */}
      <div className="space-y-3">
        <BlurFade delay={0.1} inView>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            <Highlighter
              action="underline"
              color={theme.particleColors[0]}
              strokeWidth={2.5}
            >
              Adventures
            </Highlighter>
          </h1>
        </BlurFade>

        <BlurFade delay={0.15} inView>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            A personal blog for weekend hikes, camera rolls, game modding
            experiments, and whatever else happens off the clock.
          </p>
        </BlurFade>
      </div>

      {/* WIP Container with Under Construction Overlay */}
      <BlurFade delay={0.22} inView>
        <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-background/60 p-5 sm:p-7">
          {/* Background Preview Content (Blurred & Non-Interactive) */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none space-y-6 opacity-55 blur-[2.5px] transition-all"
          >
            {/* Mini Film Strip Row */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <span>Contact Sheet // Roll 001</span>
                <span>35mm &amp; Digital</span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {FILM_ROLL_PLACEHOLDERS.map((frame) => (
                  <div
                    key={frame.label}
                    className="rounded-xl border border-border/70 bg-muted/40 p-2.5"
                  >
                    <div
                      className={`${frame.aspect} flex items-center justify-center rounded-lg border border-dashed border-border bg-gradient-to-br from-muted to-background`}
                    >
                      <CameraIcon className="size-6 text-muted-foreground/50" />
                    </div>
                    <p className="mt-2 font-mono text-[11px] text-muted-foreground">
                      {frame.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Sample Blog Post Cards */}
            <div className="grid gap-4 md:grid-cols-3">
              {SAMPLE_DISPATCHES.map((post) => {
                const Icon = post.icon;
                return (
                  <article
                    key={post.id}
                    className="flex flex-col justify-between rounded-xl border border-border/70 bg-card/80 p-4"
                  >
                    <div>
                      <div
                        className={`mb-3 flex h-28 items-center justify-center rounded-lg bg-gradient-to-br ${post.gradient}`}
                      >
                        <Icon className="size-8 text-foreground/60" />
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                        <span className="rounded-md bg-muted px-2 py-0.5 font-medium text-foreground/80">
                          {post.tag}
                        </span>
                        <span>{post.date}</span>
                      </div>
                      <h3 className="mt-2 text-sm font-semibold text-foreground">
                        {post.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center gap-1 text-[11px] text-muted-foreground">
                      <MapPinIcon className="size-3" />
                      <span>{post.location}</span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Under Construction Frosted Overlay */}
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-background/65 p-4 backdrop-blur-sm">
            <div className="relative max-w-md overflow-hidden rounded-2xl border border-border bg-background/95 p-6 text-center shadow-xl sm:p-7">
              {/* Subtle Caution Stripe Accent */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1.5 opacity-85"
                style={{
                  backgroundImage: `repeating-linear-gradient(
                    -45deg,
                    ${theme.particleColors[0]},
                    ${theme.particleColors[0]} 10px,
                    transparent 10px,
                    transparent 20px
                  )`,
                }}
              />

              <div className="mx-auto mb-3.5 flex size-12 items-center justify-center rounded-2xl border border-border/80 bg-muted/60">
                <ConstructionIcon
                  className="size-6"
                  style={{ color: theme.particleColors[0] }}
                />
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-muted/50 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                <SparklesIcon className="size-3 text-primary" />
                <span>Under Construction</span>
              </div>

              <h2 className="mt-2.5 text-xl font-bold tracking-tight text-foreground">
                Coming Soon
              </h2>

              <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                Content and templates are still pending for this page.
              </p>

              {onNavigate && (
                <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                  <Button
                    size="sm"
                    onClick={() => onNavigate("projects")}
                    className="rounded-full px-4"
                  >
                    Explore Projects Meanwhile
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onNavigate("overview")}
                    className="rounded-full px-4"
                  >
                    Back to Overview
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </BlurFade>
    </section>
  );
}
