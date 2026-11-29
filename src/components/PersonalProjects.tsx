import { memo, useMemo } from "react";
import { FolderGit2Icon } from "lucide-react";
import { PROJECTS } from "@/components/Projects";
import { BlurFade } from "@/components/ui/blur-fade";
import { MagicCard } from "@/components/ui/magic-card";
import {
  RESUME_ACCENT,
  RESUME_ACCENT_MUTED,
  RESUME_CARD_GLOW,
  selectResumeProjects,
} from "@/lib/resume";
import { cn } from "@/lib/utils";

interface ProjectsSectionProps {
  isPrinting: boolean;
}

export const ProjectsSection = memo(function ProjectsSection({
  isPrinting,
}: ProjectsSectionProps) {
  const visibleProjects = useMemo(() => selectResumeProjects(PROJECTS), []);

  if (visibleProjects.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="resume-projects-heading"
      className="space-y-4 print:h-auto print:space-y-1.5 print:overflow-visible"
    >
      <div className="resume-section-heading resume-keep-with-next flex items-center gap-2 border-b border-border pb-1.5 print:border-slate-800 print:pb-0.5">
        <FolderGit2Icon
          style={{ color: RESUME_ACCENT }}
          className="size-4 print:hidden"
          aria-hidden="true"
        />
        <h2
          id="resume-projects-heading"
          className="text-xs font-bold tracking-wider text-foreground uppercase print:text-[9.5pt] print:text-[#0f3d4c]"
        >
          Personal Projects
        </h2>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 print:h-auto print:grid-cols-2 print:gap-1.5 print:overflow-visible">
        {visibleProjects.map((project, idx) => {
          const isOrphanLast =
            visibleProjects.length % 2 === 1 &&
            idx === visibleProjects.length - 1;
          const hasHighlights =
            project.highlights && project.highlights.length > 0;

          if (isPrinting) {
            return (
              <article
                key={project.id}
                aria-label={project.title}
                className={cn(
                  "h-auto overflow-visible border border-slate-300 bg-white px-2 py-1 print:break-inside-avoid",
                  isOrphanLast && "col-span-2"
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-[9pt] font-semibold text-slate-950">
                    {project.title}
                  </h3>
                  <div className="flex shrink-0 items-center gap-2">
                    {project.repoUrl && project.repoUrl !== "#" && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[8pt] text-slate-800 underline"
                      >
                        Code
                      </a>
                    )}
                    {project.liveUrl && project.liveUrl !== "#" && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[8pt] text-slate-800 underline"
                      >
                        Live
                      </a>
                    )}
                  </div>
                </div>

                {hasHighlights ? (
                  <ul className="mt-0.5 list-disc space-y-0.5 pl-3.5 text-[8pt] leading-snug text-slate-800">
                    {project.highlights!.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-0.5 text-[8pt] leading-snug text-slate-800">
                    {project.description}
                  </p>
                )}

                <p className="mt-0.5 text-[8pt] text-slate-700">
                  <span className="font-semibold text-slate-950">Stack: </span>
                  {project.stack.join(", ")}
                </p>
              </article>
            );
          }

          return (
            <BlurFade
              key={project.id}
              inView
              delay={idx * 0.04}
              className={cn(isOrphanLast && "sm:col-span-2")}
            >
              <MagicCard
                gradientColor={RESUME_CARD_GLOW}
                gradientFrom={RESUME_ACCENT}
                gradientTo={RESUME_ACCENT_MUTED}
                className="resume-no-split rounded-xl p-4"
              >
                <article aria-label={project.title}>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-semibold tracking-tight text-foreground">
                      {project.title}
                    </h3>

                    {project.status && (
                      <span
                        style={{
                          backgroundColor: RESUME_ACCENT,
                        }}
                        className="shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-white"
                      >
                        {project.status}
                      </span>
                    )}
                  </div>

                  {hasHighlights ? (
                    <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs leading-relaxed text-muted-foreground">
                      {project.highlights!.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      {project.description}
                    </p>
                  )}

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.stack.map((techItem) => (
                      <span
                        key={techItem}
                        className="rounded-md border border-border/70 bg-background/90 px-2 py-0.5 text-[10px] font-medium text-foreground/90"
                      >
                        {techItem}
                      </span>
                    ))}
                  </div>
                </article>
              </MagicCard>
            </BlurFade>
          );
        })}
      </div>
    </section>
  );
});
