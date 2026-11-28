import type { Certification } from "@/data/certifications";

type IsoBadgeProps = {
  cert: Certification;
  tone?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  showScope?: boolean;
};

/** Typographic certification badge: seal + standard + year. */
export function IsoBadge({ cert, tone = "light", size = "md", showScope = false }: IsoBadgeProps) {
  const seal = size === "sm" ? "size-6" : size === "md" ? "size-11" : "size-16";
  const ring = tone === "light" ? "border-charcoal/20 text-charcoal" : "border-white/30 text-white";
  const subtle = tone === "light" ? "text-charcoal/70" : "text-white/70";

  if (size === "sm") {
    return (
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
    );
  }

  return (
    <div className="flex items-center gap-4">
      <span className={`relative grid ${seal} shrink-0 place-items-center rounded-full border ${ring}`} aria-hidden="true">
        <span className="absolute inset-[5px] rounded-full bg-scarlet" />
        <span className="relative font-display text-[11px] font-bold leading-none text-white">ISO</span>
      </span>
      <span className="flex flex-col">
        <span className={`font-display font-bold leading-tight ${size === "lg" ? "text-h4" : "text-lg"} ${tone === "light" ? "text-charcoal" : "text-white"}`}>
          {cert.standard}:{cert.year}
        </span>
        {showScope ? <span className={`text-sm ${subtle}`}>{cert.scope}</span> : null}
      </span>
    </div>
  );
}
