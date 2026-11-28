import Image from "next/image";

export type LogoTone = "onLight" | "onDark" | "onDarkAccent" | "onScarlet" | "mono";
export type LogoVariant = "secondary" | "primary" | "mark";

/**
 * Official artwork in /public/brand, extracted from the brand guidelines PDF.
 * `n` is the height of the logotype "N" in viewBox units; it defines the clear space on every side.
 */
const ARTWORK: Record<LogoVariant, { file: string; width: number; height: number; n: number }> = {
  secondary: { file: "logo-secondary", width: 321.7, height: 53.61, n: 32.3 },
  primary: { file: "logo-primary", width: 182.03, height: 149.27, n: 23.8 },
  mark: { file: "logo-mark", width: 109.6, height: 109.6, n: 23.8 },
};

/**
 * Guideline colour options: charcoal + scarlet drop on white; all white on charcoal and scarlet; mono black.
 * `onDarkAccent` (white wordmark + scarlet drop on charcoal) is a client-requested variant, not on guideline page 10.
 */
const TONE_SUFFIX: Record<LogoTone, string> = {
  onLight: "",
  onDark: "-white",
  onDarkAccent: "-reverse",
  onScarlet: "-white",
  mono: "-mono",
};

type LogoProps = {
  variant?: LogoVariant;
  tone?: LogoTone;
  /** Rendered height of the artwork in px (clear space is added around it). */
  height: number;
  /** Adds clear space equal to the logotype "N" height on every side. */
  clearSpace?: boolean;
  priority?: boolean;
  className?: string;
  alt?: string;
};

export function logoClearSpace(variant: LogoVariant, height: number): number {
  const art = ARTWORK[variant];
  return Math.round((art.n / art.height) * height);
}

export function Logo({
  variant = "secondary",
  tone = "onLight",
  height,
  clearSpace = false,
  priority = false,
  className = "",
  alt = "NORTECH Ferro Alloys",
}: LogoProps) {
  const art = ARTWORK[variant];
  const width = Math.round((art.width / art.height) * height);
  const pad = clearSpace ? logoClearSpace(variant, height) : 0;

  return (
    <span className={`inline-block shrink-0 leading-none ${className}`} style={pad ? { padding: pad } : undefined}>
      <Image
        src={`/brand/${art.file}${TONE_SUFFIX[tone]}.svg`}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        unoptimized
        className="block h-auto max-w-none"
        style={{ width, height }}
      />
    </span>
  );
}
