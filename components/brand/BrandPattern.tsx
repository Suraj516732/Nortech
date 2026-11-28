type BrandPatternProps = {
  /** Stroke colour of the pattern. Use white on charcoal/scarlet, charcoal on white. */
  tone?: "light" | "dark";
  /** Keep between 0.04 and 0.08: the pattern is a texture, never a feature. */
  opacity?: number;
  className?: string;
};

/** Diagonal stepped-triangle brand pattern (guidelines page 28). */
export function BrandPattern({ tone = "light", opacity = 0.06, className = "" }: BrandPatternProps) {
  return (
    <span
      aria-hidden="true"
      className={`brand-pattern ${tone === "light" ? "text-white" : "text-charcoal"} ${className}`}
      style={{ opacity }}
    />
  );
}
