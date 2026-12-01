import { memo, type CSSProperties } from "react";
import { GlobeIcon, MailIcon, PhoneIcon } from "lucide-react";
import { LinkedInLogoIcon } from "@radix-ui/react-icons";
import { PROJECTS } from "@/components/Projects";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFESSIONAL_SKILLS,
  RESUME_HEADER,
  TECHNICAL_SKILLS,
  selectResumeProjects,
  type HighlightSegment,
} from "@/lib/resume";
import { cn } from "@/lib/utils";

export interface PrintableResumeProps {
  /** Vertical spacing scale factor for print mode. */
  compaction?: number;
}

function renderPlainSegments(segments: HighlightSegment[]) {
  return segments.map((seg, idx) => (
    <span key={`${idx}-${seg.text.slice(0, 16)}`}>{seg.text}</span>
  ));
}

export const PrintableResume = memo(function PrintableResume({
  compaction = 1.0,
}: PrintableResumeProps) {
  const visibleProjects = selectResumeProjects(PROJECTS);
  const completedCerts = CERTIFICATIONS.filter(
    (cert) => cert.status !== "in-progress"
  );
  const hasOddPersonalProjectCount = visibleProjects.length % 2 === 1;

  const printStyle = {
    "--print-compaction": String(compaction),
  } as CSSProperties;

  return (
    <div
      id="printable-resume-root"
      aria-label="Printable Resume"
      className="printable-resume"
      style={printStyle}
    >
      <header className="print-header">
        <div className="print-header-main">
          <h1 className="print-name">{RESUME_HEADER.name}</h1>
          <p className="print-role-row">
            <strong>{RESUME_HEADER.title}</strong>
            <span> • </span>
            <span>{RESUME_HEADER.location}</span>
          </p>
          <p className="print-summary">{RESUME_HEADER.summary}</p>
        </div>

        <div className="print-contacts">
          {RESUME_HEADER.links.map((link) => {
            const isExternal = link.kind !== "email" && link.kind !== "phone";

            return (
              <a
                key={link.href}
                href={link.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noreferrer" : undefined}
                className="print-contact-link"
              >
                {link.kind === "email" && (
                  <MailIcon className="print-contact-icon" aria-hidden="true" />
                )}
                {link.kind === "phone" && (
                  <PhoneIcon className="print-contact-icon" aria-hidden="true" />
                )}
                {link.kind === "linkedin" && (
                  <LinkedInLogoIcon className="print-contact-icon" aria-hidden="true" />
                )}
                {link.kind === "website" && (
                  <GlobeIcon className="print-contact-icon" aria-hidden="true" />
                )}
                <span>{link.displayText}</span>
              </a>
            );
          })}
        </div>
      </header>

      <section aria-labelledby="print-education-heading" className="print-section">
        <h2 id="print-education-heading" className="print-section-title">
          Education
        </h2>

        {EDUCATION.map((edu) => (
          <div key={edu.id} className="print-block">
            <div className="print-row-head">
              <div>
                <h3 className="print-item-title">{edu.degree}</h3>
                <p className="print-item-sub">
                  {edu.school} • <span>{edu.location}</span>
                </p>
              </div>
              <time className="print-date">{edu.period}</time>
            </div>

            {edu.coursework && edu.coursework.length > 0 && (
              <p className="print-coursework">
                <strong>Relevant Coursework:</strong> {edu.coursework.join(" • ")}
              </p>
            )}
          </div>
        ))}
      </section>

      <section aria-labelledby="print-skills-heading" className="print-section">
        <h2 id="print-skills-heading" className="print-section-title">
          Technical Skills
        </h2>

        <div className="print-skills-list">
          {TECHNICAL_SKILLS.map((group) => (
            <p key={group.label} className="print-skill-line">
              <strong>{group.label}:</strong> {group.items.join(", ")}
            </p>
          ))}
          <p className="print-skill-line">
            <strong>Professional Skills:</strong>{" "}
            {PROFESSIONAL_SKILLS.join(", ")}
          </p>
        </div>
      </section>

      <section aria-labelledby="print-experience-heading" className="print-section">
        <h2 id="print-experience-heading" className="print-section-title">
          Professional Experience
        </h2>

        {EXPERIENCE.map((job, jobIndex) => {
          const shouldBreakBefore =
            Boolean(job.pageBreakBeforeInPrint) && jobIndex > 0;

          return (
            <article
              key={job.id}
              className={cn(
                "print-job",
                shouldBreakBefore && "print-page-break-before"
              )}
            >
              <div className="print-row-head">
                <div>
                  <h3 className="print-item-title">{job.role}</h3>
                  <p className="print-item-sub">
                    {job.company} — <span>{job.location}</span>
                  </p>
                </div>
                <time className="print-date">{job.period}</time>
              </div>

              {/*
              {job.metrics && job.metrics.length > 0 && (
                <div className="print-metrics">
                  {job.metrics.map((metric) => (
                    <span key={metric.label} className="print-metric-item">
                      <strong className="print-metric-value">
                        {metric.value}
                      </strong>{" "}
                      <span className="print-metric-label">{metric.label}</span>
                    </span>
                  ))}
                </div>
              )}
                */}

              <ul className="print-bullets">
                {job.highlights.map((segments, idx) => (
                  <li key={`${job.id}-b-${idx}`}>
                    {renderPlainSegments(segments)}
                  </li>
                ))}
              </ul>

              {job.projects.length > 0 && (
                <div className="print-key-projects">
                  <h4 className="print-sub-heading">Key Accomplishments</h4>
                  <div className="print-projects-grid">
                    {job.projects.map((proj) => (
                      <div key={proj.name} className="print-project-card">
                        <p className="print-project-title">{proj.name}</p>

                        {proj.summary && (
                          <p className="print-project-desc">{proj.summary}</p>
                        )}

                        {proj.bullets && proj.bullets.length > 0 && (
                          <ul className="print-project-bullets">
                            {proj.bullets.map((bullet, idx) => (
                              <li key={idx}>{bullet}</li>
                            ))}
                          </ul>
                        )}

                        {proj.tech.length > 0 && (
                          <p className="print-project-tech">
                            <strong>Technologies:</strong> {proj.tech.join(", ")}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </section>

      {completedCerts.length > 0 && (
        <section
          aria-labelledby="print-certifications-heading"
          className="print-section"
        >
          <h2 id="print-certifications-heading" className="print-section-title">
            Certifications
          </h2>

          <div className="print-projects-grid">
            {completedCerts.map((cert) => (
              <div key={cert.id} className="print-project-card">
                <div className="print-row-head">
                  <p className="print-item-sub">{cert.issuer}</p>
                  {cert.code && (
                    <span className="print-date">{cert.code}</span>
                  )}
                </div>
                <p className="print-project-title">{cert.title}</p>
                <p className="print-project-tech">
                  Issued {cert.issuedDate}
                  {cert.expiresDate ? ` • Expires ${cert.expiresDate}` : ""}
                  {cert.credentialId ? ` • ID ${cert.credentialId}` : ""}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {visibleProjects.length > 0 && (
        <section
          aria-labelledby="print-projects-heading"
          className="print-section print-projects-section"
        >
          <h2 id="print-projects-heading" className="print-section-title">
            Personal Projects
          </h2>
          <div className="print-projects-grid">
            {visibleProjects.map((project, index) => {
              const isLastOddCard =
                hasOddPersonalProjectCount &&
                index === visibleProjects.length - 1;
              const hasHighlights =
                project.highlights && project.highlights.length > 0;

              return (
                <div
                  key={project.id}
                  className={cn(
                    "print-project-card relative",
                    isLastOddCard && "print-project-card-full"
                  )}
                >
                  {project.dateRange && (
                    <span className="print-date absolute top-2 right-2">
                      {project.dateRange}
                    </span>
                  )}
                  <p className="print-project-title">{project.title}</p>
                  {hasHighlights ? (
                    <ul className="print-bullets">
                      {project.highlights!.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="print-project-desc">{project.description}</p>
                  )}
                  <p className="print-project-tech">
                    <strong>Technologies:</strong> {project.stack.join(", ")}
                  </p>
                </div>
              );
            })}
          </div>
          <p className="print-project-desc italic" style={{marginTop: "16px"}}>Visit my website to see more of my projects: <a className="underline" style={{color:"#0941b9"}} href="https://tonypunnacherry.github.io/#/projects">tonypunnacherry.github.io</a></p>
        </section>
      )}
    </div>
  );
});
