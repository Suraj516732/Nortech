import { SocialBrandIcon } from "@/components/ui/SocialBrandIcon";
import { socialLinks } from "@/data/site";

type SocialLinksProps = {
  /** Chrome behind the row. */
  tone?: "onDark" | "onLight";
  className?: string;
  /** Accessible name for the list. */
  label?: string;
};

/** Row of official social brand marks (LinkedIn, Instagram, YouTube, X, Facebook). */
export function SocialLinks({ tone = "onDark", className = "", label = "Social media" }: SocialLinksProps) {
  const shell =
    tone === "onDark"
      ? "border-white/15 bg-white/[0.04] hover:border-white/35 hover:bg-white/[0.08]"
      : "border-charcoal/12 bg-charcoal/[0.03] hover:border-charcoal/25 hover:bg-charcoal/[0.06]";

  return (
    <ul aria-label={label} className={`flex flex-wrap items-center gap-2 sm:gap-2.5 ${className}`}>
      {socialLinks.map((item) => (
        <li key={item.label}>
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            className={`grid size-8 place-items-center rounded-control border transition-colors duration-300 sm:size-10 ${shell}`}
          >
            <SocialBrandIcon name={item.icon} className="size-3.5 sm:size-[17px]" tone={tone} />
          </a>
        </li>
      ))}
    </ul>
  );
}
