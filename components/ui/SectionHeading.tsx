import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  tone?: "light" | "dark";
  id?: string;
  className?: string;
  titleClassName?: string;
  leadClassName?: string;
  as?: "h1" | "h2";
};

/** Left-aligned section heading. Guideline: never centre multi-line text. */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  tone = "light",
  id,
  className = "",
  titleClassName = "",
  leadClassName = "",
  as = "h2",
}: SectionHeadingProps) {
  const Heading = as;
  return (
    <div className={`max-w-[820px] ${className}`}>
      <Reveal>
        <p className={`eyebrow ${tone === "light" ? "text-charcoal/75" : "text-white/75"}`}>{eyebrow}</p>
      </Reveal>
      <Reveal index={1}>
        <Heading
          id={id}
          className={`mt-4 font-bold sm:mt-5 ${titleClassName || "text-h2"} ${tone === "light" ? "text-charcoal" : "text-white"}`}
        >
          {title}
        </Heading>
      </Reveal>
      {lead ? (
        <Reveal index={2}>
          <p
            className={`mt-4 max-w-[62ch] sm:mt-6 ${leadClassName || "text-lead"} ${tone === "light" ? "text-charcoal/75" : "text-white/75"}`}
          >
            {lead}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
