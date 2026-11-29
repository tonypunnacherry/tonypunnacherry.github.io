import { memo } from "react";
import { AwardIcon, BadgeCheckIcon, ClockIcon, ExternalLinkIcon } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";
import { MagicCard } from "@/components/ui/magic-card";
import {
    CERTIFICATIONS,
    RESUME_ACCENT,
    RESUME_CARD_GLOW,
    type CertificationItem,
    type CertificationVendor,
} from "@/lib/resume";

interface CertificationsSectionProps {
    isPrinting: boolean;
}

const VENDOR_CONFIG: Record<
    CertificationVendor,
    {
        label: string;
        iconUrl: string;
        printIconUrl: string;
        beamFrom: string;
        beamTo: string;
        badgeClass: string;
        printBadgeClass: string;
        iconBgClass: string;
    }
> = {
    microsoft: {
        label: "Microsoft",
        iconUrl: "https://az-icons.com/images/cdn-profiles/icon.svg",
        printIconUrl: "https://cdn-icons-png.flaticon.com/512/732/732221.png",
        beamFrom: "#00A4EF",
        beamTo: "#7FBA00",
        badgeClass:
            "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300",
        printBadgeClass: "border-sky-700 text-sky-900 bg-sky-50",
        iconBgClass: "border-sky-500/25 bg-sky-500/10 text-sky-500",
    },
    google: {
        label: "Google",
        iconUrl: "https://cdn.simpleicons.org/googlecloud/googlecloud",
        printIconUrl: "https://cdn.simpleicons.org/google/google",
        beamFrom: "#4285F4",
        beamTo: "#34A853",
        badgeClass:
            "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
        printBadgeClass: "border-emerald-700 text-emerald-900 bg-emerald-50",
        iconBgClass: "border-emerald-500/25 bg-emerald-500/10 text-emerald-500",
    },
    github: {
        label: "GitHub",
        iconUrl: "https://cdn.simpleicons.org/githubcopilot/githubcopilot",
        printIconUrl: "https://cdn.simpleicons.org/github/github",
        beamFrom: "#8B5CF6",
        beamTo: "#EC4899",
        badgeClass:
            "border-slate-500/30 bg-slate-500/10 text-slate-700 dark:text-slate-300",
        printBadgeClass: "border-slate-700 text-slate-900 bg-slate-100",
        iconBgClass: "border-slate-500/25 bg-slate-500/10 text-foreground",
    },
};

function formatStatusLabel(cert: CertificationItem, compact = false) {
    if (cert.status === "in-progress") {
        return cert.expectedDate
            ? `In Progress ${compact ? "•" : "·"} Target ${cert.expectedDate}`
            : "In Progress";
    }
    const exp = cert.expiresDate
        ? ` ${compact ? "• Expires" : "· Exp"} ${cert.expiresDate}`
        : "";
    return `Issued ${cert.issuedDate}${exp}`;
}

export const CertificationsSection = memo(function CertificationsSection({
    isPrinting,
}: CertificationsSectionProps) {
    if (!CERTIFICATIONS.length) return null;

    return (
        <section
            aria-labelledby="resume-certifications-heading"
            className="space-y-4 print:h-auto print:space-y-1.5 print:overflow-visible"
        >
            <div className="resume-section-heading resume-keep-with-next flex items-center gap-2 border-b border-border pb-1.5 print:border-slate-800 print:pb-0.5">
                <AwardIcon style={{ color: RESUME_ACCENT }} className="size-4 print:hidden" aria-hidden="true" />
                <h2
                    id="resume-certifications-heading"
                    className="text-xs font-bold tracking-wider text-foreground uppercase print:text-[9.5pt] print:text-[#0f3d4c]"
                >
                    Certifications
                </h2>
            </div>

            <div className="grid items-stretch gap-3 sm:grid-cols-2 lg:grid-cols-3 print:grid-cols-3 print:gap-1.5">
                {CERTIFICATIONS.map((cert, idx) => {
                    const vendor = VENDOR_CONFIG[cert.vendor];
                    const isInProgress = cert.status === "in-progress";

                    if (isPrinting) {
                        return (
                            <article
                                key={cert.id}
                                aria-label={cert.title}
                                className="flex flex-col justify-between border border-slate-300 bg-white px-2 py-1 print:break-inside-avoid"
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-1.5">
                                        <span
                                            className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[7pt] font-semibold tracking-wide uppercase ${vendor.printBadgeClass}`}
                                        >
                                            <img src={vendor.printIconUrl} alt="" aria-hidden="true" className="size-2.5 shrink-0" />
                                            {vendor.label}
                                        </span>
                                        {cert.code && (
                                            <span className="font-mono text-[7.5pt] font-medium text-slate-600">{cert.code}</span>
                                        )}
                                    </div>
                                    <h3 className="mt-1 text-[8.5pt] leading-tight font-semibold text-slate-950">{cert.title}</h3>
                                </div>
                                <p className="mt-1 text-[7.5pt] text-slate-700">{formatStatusLabel(cert, true)}</p>
                            </article>
                        );
                    }

                    return (
                        <BlurFade key={cert.id} inView delay={idx * 0.05} className="h-full">
                            <div className="group resume-no-split relative h-full overflow-hidden rounded-xl transition-transform duration-300 hover:-translate-y-0.5">
                                <MagicCard
                                    gradientColor={RESUME_CARD_GLOW}
                                    gradientFrom={vendor.beamFrom}
                                    gradientTo={vendor.beamTo}
                                    className="relative flex h-full flex-col rounded-xl p-4"
                                >
                                    {/* Watermark with bottom-right spacing */}
                                    <img
                                        src={vendor.iconUrl}
                                        alt=""
                                        aria-hidden="true"
                                        className="pointer-events-none absolute right-3 bottom-3 size-20 opacity-[0.07] select-none transition-transform duration-300 group-hover:scale-105"
                                    />

                                    <article aria-label={cert.title} className="relative z-10 flex h-full flex-col justify-between gap-2.5">
                                        <div>
                                            {/* Top Pill Row: Vendor Pill + Code */}
                                            <div className="flex items-center justify-between gap-2">
                                                <span
                                                    className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-semibold tracking-wide ${vendor.badgeClass}`}
                                                >
                                                    <img src={vendor.printIconUrl} alt="" aria-hidden="true" className="size-2.5 shrink-0" />
                                                    {vendor.label}
                                                </span>

                                                {cert.code && (
                                                    <span className="rounded bg-muted/80 px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground">
                                                        {cert.code}
                                                    </span>
                                                )}
                                            </div>

                                            {/* Larger Floated Badge + Wrapping Title */}
                                            <div className="mt-2.5 flow-root">
                                                <div
                                                    className={`float-left mr-3 mb-0.5 flex size-12 shrink-0 items-center justify-center rounded-xl border shadow-xs transition-transform duration-300 group-hover:scale-105 ${vendor.iconBgClass}`}
                                                >
                                                    {cert.badgeImageUrl ? (
                                                        <img
                                                            src={cert.badgeImageUrl}
                                                            alt={`${cert.title} badge`}
                                                            loading="lazy"
                                                            className="size-10 rounded-lg object-contain"
                                                        />
                                                    ) : isInProgress ? (
                                                        <ClockIcon className="size-6" aria-hidden="true" />
                                                    ) : (
                                                        <BadgeCheckIcon className="size-6" aria-hidden="true" />
                                                    )}
                                                </div>

                                                <h3 className="text-sm leading-snug font-semibold tracking-tight text-foreground">
                                                    {cert.title}
                                                </h3>
                                            </div>
                                        </div>

                                        {/* Full-width Footer */}
                                        <div className="mt-auto flex items-center justify-between gap-2 pt-1 text-xs text-muted-foreground">
                                            <span className={`truncate ${isInProgress ? "font-medium text-amber-600 dark:text-amber-400" : ""}`}>
                                                {formatStatusLabel(cert)}
                                            </span>

                                            {cert.credentialUrl && (
                                                <a
                                                    href={cert.credentialUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex shrink-0 items-center gap-1 font-medium text-foreground/80 transition-colors hover:text-foreground"
                                                >
                                                    {isInProgress ? "Exam" : "Verify"}
                                                    <ExternalLinkIcon className="size-3" aria-hidden="true" />
                                                </a>
                                            )}
                                        </div>
                                    </article>
                                </MagicCard>

                                <BorderBeam
                                    size={100}
                                    duration={8}
                                    delay={idx * 1.5}
                                    borderWidth={1.5}
                                    colorFrom={vendor.beamFrom}
                                    colorTo={vendor.beamTo}
                                    className="pointer-events-none z-20 rounded-xl"
                                />
                            </div>
                        </BlurFade>
                    );
                })}
            </div>
        </section>
    );
});