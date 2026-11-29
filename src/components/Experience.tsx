import { memo } from "react";
import { BriefcaseIcon } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";
import { Highlighter } from "@/components/ui/highlighter";
import { MagicCard } from "@/components/ui/magic-card";
import { NumberTicker } from "@/components/ui/number-ticker";
import {
  EXPERIENCE,
  RESUME_ACCENT,
  RESUME_ACCENT_MUTED,
  RESUME_CARD_GLOW,
  RESUME_HIGHLIGHT_BG,
  type HighlightSegment,
} from "@/lib/resume";
import { cn } from "@/lib/utils";

interface ExperienceSectionProps {
  isPrinting: boolean;
}

function renderHighlight(
  seg: HighlightSegment,
  index: number,
  isPrinting: boolean
) {
  if (!seg.highlight) {
    return <span key={`txt-${index}-${seg.text.slice(0, 16)}`}>{seg.text}</span>;
  }

  if (isPrinting) {
    return (
      <strong
        key={`prt-${index}-${seg.text.slice(0, 16)}`}
        className="font-semibold text-slate-950"
      >
        {seg.text}
      </strong>
    );
  }

  const key = `hl-${index}-${seg.text.slice(0, 20)}`;

  if (seg.highlight === "highlight") {
    return (
      <Highlighter key={key} action="highlight" color={RESUME_HIGHLIGHT_BG}>
        <span className="font-medium text-foreground">{seg.text}</span>
      </Highlighter>
    );
  }

  if (seg.highlight === "box") {
    return (
      <Highlighter
        key={key}
        action="box"
        color={RESUME_ACCENT_MUTED}
        strokeWidth={1.5}
      >
        <span className="px-0.5 font-medium text-foreground">{seg.text}</span>
      </Highlighter>
    );
  }

  return (
    <Highlighter
      key={key}
      action="underline"
      color={RESUME_ACCENT}
      strokeWidth={2}
    >
      <span className="font-medium text-foreground">{seg.text}</span>
    </Highlighter>
  );
}

export const ExperienceSection = memo(function ExperienceSection({
  isPrinting,
}: ExperienceSectionProps) {
  return (
    <section
      aria-labelledby="resume-experience-heading"
      className="space-y-5 print:space-y-2"
    >
      <div className="resume-section-heading resume-keep-with-next flex items-center gap-2 border-b border-border pb-1.5 print:border-slate-800 print:pb-1">
        <BriefcaseIcon
          style={{ color: RESUME_ACCENT }}
          className="size-4 print:hidden"
          aria-hidden="true"
        />
        <h2
          id="resume-experience-heading"
          className="text-xs font-bold tracking-wider text-foreground uppercase print:text-[9.5pt] print:text-[#0f3d4c]"
        >
          Work Experience
        </h2>
      </div>

      <div className="space-y-8 print:space-y-3.5">
        {EXPERIENCE.map((job, jobIdx) => {
          const articleContent = (
            <article
              key={job.id}
              aria-label={`${job.role} at ${job.company}`}
              className="relative"
            >
              <div
                style={{
                  borderColor: isPrinting ? undefined : `${RESUME_ACCENT}45`,
                }}
                className="resume-no-split relative border-l-2 pl-4 sm:pl-5 print:border-l-0 print:pl-0"
              >
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: RESUME_ACCENT }}
                  className={cn(
                    "absolute -left-[5px] top-1.5 size-2 rounded-full ring-4 ring-background print:hidden",
                    job.isCurrent && "animate-pulse"
                  )}
                />

                <div className="flex flex-col justify-between gap-1.5 sm:flex-row sm:items-baseline">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-semibold tracking-tight text-foreground print:text-[10.5pt] print:text-slate-950">
                        {job.role}
                      </h3>
                    </div>
                    <p className="mt-0.5 text-sm font-medium text-foreground/90 print:text-[9.2pt] print:text-slate-800">
                      {job.company}{" "}
                      <span className="font-normal text-muted-foreground print:text-slate-700">
                        - {job.location}
                      </span>
                    </p>
                  </div>

                  <span className="text-xs font-medium tabular-nums text-muted-foreground print:text-[8.8pt] print:text-slate-700">
                    <time>{job.period}</time>
                  </span>
                </div>

                {job.metrics && job.metrics.length > 0 && (
                  <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3 print:mt-1.5 print:flex print:flex-wrap print:gap-x-6 print:gap-y-1">
                    {job.metrics.map((metric, idx) =>
                      isPrinting ? (
                        <div
                          key={metric.label}
                          className="print:flex print:items-baseline print:gap-1.5"
                        >
                          <div className="text-[10pt] font-bold text-[#0f3d4c]">
                            {metric.value}
                          </div>
                          <p className="text-[8.8pt] font-semibold text-slate-900">
                            {metric.label}
                          </p>
                        </div>
                      ) : (
                        <BlurFade
                          key={metric.label}
                          inView
                          delay={idx * 0.05}
                          className="h-full"
                        >
                          <div className="relative h-full overflow-hidden rounded-xl border border-border/80 bg-muted/30 p-3.5">
                            <div
                              style={{ color: RESUME_ACCENT }}
                              className="text-2xl font-bold tracking-tight tabular-nums sm:text-3xl"
                            >
                              <NumberTicker
                                value={metric.value}
                                delay={idx * 0.02}
                              />
                            </div>
                            <p className="mt-0.5 text-xs font-semibold text-foreground">
                              {metric.label}
                            </p>
                            <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
                              {metric.detail}
                            </p>
                            <BorderBeam
                              size={180}
                              duration={16}
                              delay={idx * 2.5}
                              borderWidth={1}
                              colorFrom="#94a3b8"
                              colorTo="#cbd5e1"
                            />
                          </div>
                        </BlurFade>
                      )
                    )}
                  </div>
                )}

                <ul className="mt-3.5 space-y-2 text-sm leading-relaxed text-foreground/85 print:mt-1.5 print:list-disc print:space-y-0.5 print:pl-4 print:text-[8.8pt] print:leading-snug print:text-slate-900">
                  {job.highlights.map((segments, bulletIdx) => {
                    const bulletKey =
                      segments.map((s) => s.text).join("").slice(0, 24) ||
                      `b-${bulletIdx}`;
                    return (
                      <li
                        key={bulletKey}
                        className="flex items-start gap-2.5 print:list-item print:gap-0"
                      >
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: RESUME_ACCENT }}
                          className="mt-2 size-1.5 shrink-0 rounded-full print:hidden"
                        />
                        <span className="min-w-0 flex-1">
                          {segments.map((seg, segIdx) =>
                            renderHighlight(seg, segIdx, isPrinting)
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {job.projects.length > 0 && (
                <div className="mt-4 space-y-2 pl-4 sm:pl-5 print:mt-2 print:space-y-1 print:pl-0">
                  <p className="resume-keep-with-next text-[11px] font-bold tracking-wider text-muted-foreground uppercase print:text-[8.5pt] print:text-[#0f3d4c]">
                    Key Projects
                  </p>
                  <div className="grid gap-2.5 sm:grid-cols-2 print:grid-cols-2 print:gap-2">
                    {job.projects.map((proj, idx) =>
                      isPrinting ? (
                        <div
                          key={proj.name}
                          className="resume-no-split border border-slate-300 bg-white px-2.5 py-1.5"
                        >
                          <p className="text-[8.8pt] font-semibold text-slate-950">
                            {proj.name}
                          </p>
                          <p className="mt-0.5 text-[8pt] leading-snug text-slate-800">
                            {proj.summary}
                          </p>
                          <p className="mt-1 text-[8pt] text-slate-700">
                            <span className="font-semibold text-slate-950">
                              Tech:{" "}
                            </span>
                            {proj.tech.join(", ")}
                          </p>
                        </div>
                      ) : (
                        <BlurFade
                          key={proj.name}
                          inView
                          delay={idx * 0.05}
                          className="h-full"
                        >
                          <MagicCard
                            gradientColor={RESUME_CARD_GLOW}
                            gradientFrom={RESUME_ACCENT}
                            gradientTo={RESUME_ACCENT_MUTED}
                            className="resume-no-split h-full rounded-xl p-3.5"
                          >
                            <p className="text-xs font-semibold text-foreground">
                              {proj.name}
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                              {proj.summary}
                            </p>
                            <div className="mt-2.5 flex flex-wrap gap-1.5">
                              {proj.tech.map((t) => (
                                <span
                                  key={t}
                                  className="rounded-md border border-border/70 bg-background/90 px-2 py-0.5 text-[10px] font-medium text-foreground/90"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                          </MagicCard>
                        </BlurFade>
                      )
                    )}
                  </div>
                </div>
              )}
            </article>
          );

          if (isPrinting) {
            return articleContent;
          }

          return (
            <BlurFade key={job.id} inView delay={jobIdx * 0.05}>
              {articleContent}
            </BlurFade>
          );
        })}
      </div>
    </section>
  );
});