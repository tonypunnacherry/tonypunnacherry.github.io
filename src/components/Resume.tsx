import { GraduationCapIcon } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { ResumeHeader } from "@/components/ResumeHeader";
import { SkillsSection } from "@/components/Skills";
import { ExperienceSection } from "@/components/Experience";
import { ProjectsSection } from "./PersonalProjects";
import { PrintableResume } from "./PrintableResume";
import {
  EDUCATION,
  RESUME_ACCENT,
  RESUME_SPACING,
} from "@/lib/resume";
import type { Season } from "@/lib/season";
import { cn } from "@/lib/utils";
import { CertificationsSection } from "./Certifications";

interface ExperienceTabProps {
  season?: Season;
}

export function ExperienceTab(_props: ExperienceTabProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      <section
        aria-label="Resume"
        className="pb-24 sm:pb-28 print:hidden"
      >
        <article
          aria-label="Resume Document"
          className="relative overflow-hidden rounded-2xl border border-border bg-background p-5 shadow-md shadow-black/5 sm:p-8 dark:shadow-black/25"
        >
          <div
            aria-hidden="true"
            style={{
              backgroundImage: `radial-gradient(${RESUME_ACCENT} 1.1px, transparent 1.1px)`,
              backgroundSize: "18px 18px",
              maskImage:
                "radial-gradient(ellipse at top right, rgba(0, 0, 0, 1), transparent 75%)",
              WebkitMaskImage:
                "radial-gradient(ellipse at top right, rgba(0, 0, 0, 1), transparent 75%)",
            }}
            className="pointer-events-none absolute inset-0 opacity-15"
          />

          <div className={cn("relative z-10", RESUME_SPACING.sectionGap)}>
            <ResumeHeader isPrinting={false} onPrint={handlePrint} />

            <BlurFade inView delay={0.04}>
              <section
                aria-labelledby="resume-education-heading"
                className="space-y-3"
              >
                <div className="flex items-center gap-2 border-b border-border pb-1.5">
                  <GraduationCapIcon
                    style={{ color: RESUME_ACCENT }}
                    className="size-4"
                    aria-hidden="true"
                  />
                  <h2
                    id="resume-education-heading"
                    className="text-xs font-bold tracking-wider text-foreground uppercase"
                  >
                    Education
                  </h2>
                </div>

                <div className="space-y-3">
                  {EDUCATION.map((edu) => (
                    <div key={edu.id} className="space-y-1">
                      <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                        <div>
                          <h3 className="text-sm font-semibold text-foreground sm:text-base">
                            {edu.degree}
                          </h3>
                          <p className="text-xs text-foreground/85 sm:text-sm">
                            {edu.school} •{" "}
                            <span className="text-muted-foreground">
                              {edu.location}
                            </span>
                          </p>
                        </div>
                        <span className="text-xs font-medium tabular-nums text-muted-foreground">
                          <time>{edu.period}</time>
                        </span>
                      </div>

                      {edu.coursework && edu.coursework.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {edu.coursework.map((course) => (
                            <span
                              key={course}
                              className="rounded-md border border-border/70 bg-muted/60 px-2 py-0.5 text-xs text-foreground/90"
                            >
                              {course}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            </BlurFade>

            <SkillsSection isPrinting={false} />
            <ExperienceSection isPrinting={false} />
            <ProjectsSection isPrinting={false} />
            <CertificationsSection isPrinting={false} />
          </div>
        </article>
      </section>

      <PrintableResume compaction={2.5} />
    </>
  );
}