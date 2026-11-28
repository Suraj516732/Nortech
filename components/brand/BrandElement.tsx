type BrandElementProps = {
  className?: string;
  /** Fill colour class, e.g. "text-scarlet", "text-white". */
  colorClass?: string;
  style?: React.CSSProperties;
  /** Draw the element as a 2px outline (70% stroke) with a faint 9% fill, instead of a solid shape. */
  outline?: boolean;
};

/** Angled bracket brand element (guidelines page 25). Decorative: always hidden from assistive tech. */
export function BrandElement({ className = "", colorClass = "text-scarlet", style, outline = false }: BrandElementProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 572 513"
      className={`${colorClass} ${outline ? "overflow-visible" : ""} ${className}`}
      style={style}
      fill="currentColor"
    >
      <path
        d="M42 0C20 0 0 17 0 40V473C0 495 18 513 40 513H340.5L298.5 471L256.5 429H84V143.5L453.5 513H571L66.5 7C59 2 51 0 42 0Z"
        {...(outline
          ? {
              fillOpacity: 0.09,
              stroke: "currentColor",
              strokeOpacity: 0.7,
              strokeWidth: 2,
              strokeLinejoin: "round" as const,
              vectorEffect: "non-scaling-stroke" as const,
            }
          : {})}
      />
    </svg>
  );
}
