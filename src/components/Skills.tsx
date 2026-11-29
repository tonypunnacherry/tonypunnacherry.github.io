import { memo } from "react";
import { Code2Icon, UsersIcon } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { MagicCard } from "@/components/ui/magic-card";
import {
  PROFESSIONAL_SKILLS,
  RESUME_ACCENT,
  RESUME_ACCENT_MUTED,
  RESUME_CARD_GLOW,
  TECHNICAL_SKILLS,
} from "@/lib/resume";

interface SkillsSectionProps {
  isPrinting: boolean;
}

export const SkillsSection = memo(function SkillsSection({
  isPrinting,
}: SkillsSectionProps) {
  return (
    <section
      aria-labelledby="resume-skills-heading"
      className="resume-no-split space-y-3 print:space-y-1"
    >
      <div className="resume-section-heading flex items-center gap-2 border-b border-border pb-1.5 print:border-slate-800 print:pb-1">
        <Code2Icon
          style={{ color: RESUME_ACCENT }}
          className="size-4 print:hidden"
          aria-hidden="true"
        />
        <h2
          id="resume-skills-heading"
          className="text-xs font-bold tracking-wider text-foreground uppercase print:text-[9.5pt] print:text-[#0f3d4c]"
        >
          Technical Skills
        </h2>
      </div>

      {isPrinting ? (
        <dl className="space-y-0.5 text-[8.8pt] leading-snug text-slate-800">
          {TECHNICAL_SKILLS.map((group) => (
            <div key={group.label} className="flex flex-wrap gap-x-1.5">
              <dt className="font-semibold text-slate-950">{group.label}:</dt>
              <dd>{group.items.join(", ")}</dd>
            </div>
          ))}
          <div className="flex flex-wrap gap-x-1.5 pt-0.5">
            <dt className="font-semibold text-slate-950">
              Engineering &amp; Collaboration:
            </dt>
            <dd>{PROFESSIONAL_SKILLS.join(", ")}</dd>
          </div>
        </dl>
      ) : (
        <>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {TECHNICAL_SKILLS.map((group, idx) => (
              <BlurFade key={group.label} inView delay={idx * 0.04} className="h-full">
                <MagicCard
                  gradientColor={RESUME_CARD_GLOW}
                  gradientFrom={RESUME_ACCENT}
                  gradientTo={RESUME_ACCENT_MUTED}
                  className="h-full rounded-xl border border-border/70 bg-muted/35 p-3.5"
                >
                  <p className="text-xs font-semibold text-foreground">
                    {group.label}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded border border-border/65 bg-background px-1.5 py-0.5 text-[11px] font-medium text-foreground/90"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </MagicCard>
              </BlurFade>
            ))}
          </div>

          <BlurFade inView delay={0.12}>
            <div className="pt-1">
              <div className="mb-2 flex items-center gap-1.5">
                <UsersIcon
                  style={{ color: RESUME_ACCENT }}
                  className="size-3.5"
                  aria-hidden="true"
                />
                <span className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                  Professional &amp; Engineering Practices
                </span>
              </div>

              <ul
                aria-label="Professional skills list"
                className="flex flex-wrap gap-1.5"
              >
                {PROFESSIONAL_SKILLS.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-border/70 bg-muted/60 px-2.5 py-1 text-xs font-medium text-foreground"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </BlurFade>
        </>
      )}
    </section>
  );
});