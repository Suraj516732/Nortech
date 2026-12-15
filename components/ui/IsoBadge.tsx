import Link from "next/link";
import type { Certification } from "@/data/certifications";
import { certificationHref } from "@/data/certifications";
import { IsoSeal } from "@/components/ui/IsoSeal";

type IsoBadgeProps = {
  cert: Certification;
  tone?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  showScope?: boolean;
  /** When false, renders a non-link badge (About section itself). Default true. */
  link?: boolean;
};

/** Typographic certification badge: seal + standard + year. Links to About certifications by default. */
export function IsoBadge({ cert, tone = "light", size = "md", showScope = false, link = true }: IsoBadgeProps) {
  const seal = size === "sm" ? "size-6" : size === "md" ? "size-20" : "size-[104px]";
  const subtle = tone === "light" ? "text-charcoal/70" : "text-white/70";
  const focus =
    tone === "light"
      ? "focus-visible:outline-scarlet"
      : "focus-visible:outline-white";

  const body =
    size === "sm" ? (
      <span className={`inline-flex items-center gap-2 text-[13px] font-semibold ${tone === "light" ? "text-charcoal" : "text-white"}`}>
        <svg viewBox="0 0 24 24" className={`${seal} shrink-0`} aria-hidden="true" fill="none">
          <circle cx="12" cy="12" r="10.5" stroke="currentColor" strokeOpacity="0.35" />
          <circle cx="12" cy="12" r="7.5" fill="#a21a1a" />
          <path d="m8.8 12.2 2.1 2.1 4.3-4.4" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="whitespace-nowrap">
          {cert.standard}:{cert.year}
        </span>
      </span>
    ) : (
      <span className="flex items-center gap-4">
        <span className={tone === "light" ? "text-charcoal" : "text-white"}>
          <IsoSeal className={seal} />
        </span>
        <span className="flex flex-col">
          <span className={`font-display font-bold leading-tight ${size === "lg" ? "text-h4" : "text-lg"} ${tone === "light" ? "text-charcoal" : "text-white"}`}>
            {cert.standard}:{cert.year}
          </span>
          {showScope ? <span className={`text-sm ${subtle}`}>{cert.scope}</span> : null}
        </span>
      </span>
    );

  if (!link) return body;

  return (
    <Link
      href={certificationHref(cert)}
      className={`inline-flex rounded-control outline-none transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 ${focus}`}
      aria-label={`View ${cert.standard}:${cert.year} on About`}
    >
      {body}
    </Link>
  );
}
