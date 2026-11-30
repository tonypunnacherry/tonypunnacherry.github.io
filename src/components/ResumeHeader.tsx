import {
  ExternalLinkIcon,
  GlobeIcon,
  MailIcon,
  MapPinIcon,
  PrinterIcon,
  PhoneIcon,
} from "lucide-react";
import { GitHubLogoIcon, LinkedInLogoIcon } from "@radix-ui/react-icons";
import { Button } from "@/components/ui/button";
import {
  RESUME_ACCENT,
  RESUME_HEADER,
  type ResumeLinkKind,
} from "@/lib/resume";

interface ResumeHeaderProps {
  isPrinting: boolean;
  onPrint: () => void;
}

function LinkIcon({ kind }: { kind: ResumeLinkKind }) {
  switch (kind) {
    case "email":
      return <MailIcon className="size-3.5 shrink-0" aria-hidden="true" />;
    case "phone":
      return <PhoneIcon className="size-3.5 shrink-0" aria-hidden="true" />;
    case "linkedin":
      return (
        <LinkedInLogoIcon className="size-3.5 shrink-0" aria-hidden="true" />
      );
    case "website":
      return <GlobeIcon className="size-3.5 shrink-0" aria-hidden="true" />;
  }
}

export function ResumeHeader({ isPrinting, onPrint }: ResumeHeaderProps) {
  const accentColor = isPrinting ? "#0f3d4c" : RESUME_ACCENT;

  return (
    <header className="resume-no-split border-b border-border pb-4 print:border-slate-800 print:pb-2">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        {/* Left: Name, Title & Location */}
        <div className="shrink-0 space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl print:text-[19pt] print:leading-tight print:text-slate-950">
            {RESUME_HEADER.name}
          </h1>

          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium print:text-[9.5pt]">
            <span
              style={{ color: accentColor }}
              className="whitespace-nowrap font-semibold"
            >
              {RESUME_HEADER.title}
            </span>
            <span className="text-muted-foreground" aria-hidden="true">
              •
            </span>
            <span className="inline-flex items-center gap-1 whitespace-nowrap text-muted-foreground print:text-slate-700">
              <MapPinIcon
                style={{ color: RESUME_ACCENT }}
                className="size-3.5 shrink-0 print:hidden"
                aria-hidden="true"
              />
              <span>{RESUME_HEADER.location}</span>
            </span>
          </div>
        </div>

        {/* Right: Print Action & Contact Links */}
        <div className="flex flex-col items-start gap-2.5 sm:max-w-md sm:items-end lg:max-w-lg print:max-w-none print:gap-0">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onPrint}
            data-no-print="true"
            aria-label="Print or save resume as PDF"
            className="rounded-full bg-background/90 backdrop-blur-md print:hidden"
          >
            <PrinterIcon className="mr-1.5 size-3.5" aria-hidden="true" />
            Print / PDF
          </Button>

          <ul
            aria-label="Contact and profile links"
            className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-xs sm:justify-end print:gap-x-3 print:gap-y-1 print:text-[8.5pt]"
          >
            {RESUME_HEADER.links.filter(item => item.kind == "email" || item.kind == "website").map((item) => {
              const isExternal =
                item.kind !== "email" && item.kind !== "phone";

              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="group inline-flex items-center gap-1 whitespace-nowrap font-medium text-foreground/85 transition-colors hover:text-foreground print:text-slate-900 print:underline print:decoration-slate-400 print:underline-offset-2"
                  >
                    <span
                      style={{ color: accentColor }}
                      className="inline-flex shrink-0 items-center"
                    >
                      <LinkIcon kind={item.kind} />
                    </span>
                    <span>{item.displayText}</span>
                    {isExternal && (
                      <ExternalLinkIcon
                        className="size-3 shrink-0 opacity-50 transition-opacity group-hover:opacity-100 print:hidden"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <p className="mt-3 max-w-3xl text-xs leading-relaxed text-muted-foreground sm:text-sm print:mt-1.5 print:max-w-none print:text-[9pt] print:leading-snug print:text-slate-800">
        {RESUME_HEADER.summary}
      </p>
    </header>
  );
}