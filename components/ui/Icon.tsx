export type IconName =
  | "arrow-right"
  | "cart"
  | "truck"
  | "arrow-up-right"
  | "chevron-down"
  | "chevron-left"
  | "chevron-right"
  | "plus"
  | "menu"
  | "close"
  | "phone"
  | "mail"
  | "pin"
  | "clock"
  | "whatsapp"
  | "linkedin"
  | "instagram"
  | "facebook"
  | "youtube"
  | "twitter"
  | "check"
  | "chemistry"
  | "size"
  | "package"
  | "steel"
  | "iron"
  | "foundries"
  | "automotive"
  | "engineering"
  | "globe"
  | "shield"
  | "award"
  | "leaf"
  | "hard-hat"
  | "drum"
  | "jumbo-bag"
  | "gunny-bag"
  | "download"
  | "pause"
  | "play";

/** Cog outline (8 teeth) computed once, so the icon stays crisp and symmetric. */
const GEAR = (() => {
  const teeth = 8;
  const root = 6.9;
  const tip = 9.7;
  const pt = (r: number, deg: number) => {
    const a = (deg * Math.PI) / 180;
    return `${(12 + r * Math.cos(a)).toFixed(2)} ${(12 + r * Math.sin(a)).toFixed(2)}`;
  };
  let d = "";
  for (let i = 0; i < teeth; i += 1) {
    const c = (360 / teeth) * i - 90;
    d += `${i === 0 ? "M" : "L"}${pt(root, c - 12)}L${pt(tip, c - 7.5)}L${pt(tip, c + 7.5)}L${pt(root, c + 12)}A${root} ${root} 0 0 1 ${pt(root, c + 360 / teeth - 12)}`;
  }
  return `${d}Z`;
})();

const PATHS: Record<IconName, React.ReactNode> = {
  "arrow-right": <path d="M4 12h15M13 6l6 6-6 6" />,
  "arrow-up-right": <path d="M7 17 17 7M8 7h9v9" />,
  "chevron-down": <path d="m6 9 6 6 6-6" />,
  "chevron-left": <path d="m15 6-6 6 6 6" />,
  "chevron-right": <path d="m9 6 6 6-6 6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  phone: (
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="1" />
      <path d="m3.5 6 8.5 7 8.5-7" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7L4 20Z" />
      <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-1.8-1.8l.8-1-1-2L9 9.5Z" />
    </>
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
    </>
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </>
  ),
  facebook: (
    <path d="M14 8h2.5V5H14a4 4 0 0 0-4 4v2H7.5v3H10v7h3v-7h2.2l.5-3H13V9a1 1 0 0 1 1-1Z" />
  ),
  youtube: (
    <>
      <rect x="2.5" y="6" width="19" height="12" rx="3" />
      <path d="m10 9.5 5 2.5-5 2.5v-5Z" />
    </>
  ),
  /** X (Twitter) — filled mark reads clearer at small sizes */
  twitter: (
    <path
      fill="currentColor"
      stroke="none"
      d="M13.4 10.6 20.2 3h-1.6l-5.9 6.6L8 3H3.2l7.1 10.1L3.2 21H4.8l6.5-7.3L16.3 21H21l-7.6-10.4Zm-2.3 2.6-.75-1.05L5.4 4.2h2.56l4.82 6.76.75 1.05 6.35 8.9h-2.56l-5.22-7.36Z"
    />
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  cart: (
    <>
      <circle cx="9" cy="20" r="1.5" />
      <circle cx="18" cy="20" r="1.5" />
      <path d="M2.5 3.5h2.2l2.3 11.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L20.5 7H6" />
    </>
  ),
  truck: (
    <>
      <path d="M2.5 6.5h11v10h-11zM13.5 10h4l3 3v3.5h-7" />
      <circle cx="6.5" cy="17.5" r="1.8" />
      <circle cx="17.5" cy="17.5" r="1.8" />
    </>
  ),
  chemistry: (
    <>
      <path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3" />
      <path d="M7.5 15h9" />
    </>
  ),
  size: (
    <>
      <rect x="3" y="8" width="18" height="8" rx="1" />
      <path d="M7 8v3M11 8v4M15 8v3M19 8v4" />
    </>
  ),
  package: (
    <>
      <path d="M12 3 4 7v10l8 4 8-4V7l-8-4Z" />
      <path d="m4 7 8 4 8-4M12 11v10" />
    </>
  ),
  /* Rolled steel coil, standing: top face with the bore, banded body */
  steel: (
    <>
      <path d="M4 8v8c0 1.8 3.6 3.2 8 3.2s8-1.4 8-3.2V8" fill="currentColor" fillOpacity="0.16" />
      <ellipse cx="12" cy="8" rx="8" ry="3.2" fill="currentColor" fillOpacity="0.1" />
      <ellipse cx="12" cy="8" rx="3.4" ry="1.4" />
      <path d="M7.2 8.6c1.2-.9 2.9-1.4 4.8-1.4M4 12c0 1.8 3.6 3.2 8 3.2s8-1.4 8-3.2" strokeOpacity="0.7" />
    </>
  ),
  /* Hot pig-iron ingots stacked, with heat marks above */
  iron: (
    <>
      <path d="M2 20.2 3.4 15.6h6.2L11 20.2Z" fill="currentColor" fillOpacity="0.16" />
      <path d="M13 20.2l1.4-4.6h6.2l1.4 4.6Z" fill="currentColor" fillOpacity="0.16" />
      <path d="M7.5 15.6 8.9 11h6.2l1.4 4.6Z" fill="currentColor" fillOpacity="0.16" />
      <path d="M12 3.6v3.2M8.2 5l1.3 2.2M15.8 5l-1.3 2.2" />
    </>
  ),
  /* Foundry shed: sawtooth roof, chimney with smoke, doors */
  foundries: (
    <>
      <path d="M3 20.5V13.6L8 10.5v3.1l5-3.1v3.1l5-3.1v10" fill="currentColor" fillOpacity="0.14" />
      <path d="M18 10.5V5h3.2v15.5M2 20.5h20" />
      <path d="M5.5 20.5v-3h3v3M11 17.2h2.5M15.2 17.2h.01" />
      <path d="M19.6 3.4c.9-.6 1.8-.9 1.8-2" strokeOpacity="0.7" />
    </>
  ),
  /* Car, side profile */
  automotive: (
    <>
      <path
        d="M2.4 16v-2.6c0-.8.5-1.4 1.2-1.6l3-.8 2.3-3a1.8 1.8 0 0 1 1.4-.7h4.3c.6 0 1.1.3 1.5.7l2.3 3 3.1.6c.9.2 1.5.9 1.5 1.8V16h-2.1a2.7 2.7 0 0 0-5.4 0H9.7a2.7 2.7 0 0 0-5.4 0Z"
        fill="currentColor"
        fillOpacity="0.14"
      />
      <path d="M9.9 8.2l-1.5 2.7h5.1V8.2ZM15.1 8.2v2.7h3L16.6 9a1.1 1.1 0 0 0-.8-.8ZM11.8 11.4v3.6" />
      <circle cx="7" cy="16.4" r="2.1" fill="currentColor" fillOpacity="0.14" />
      <circle cx="17" cy="16.4" r="2.1" fill="currentColor" fillOpacity="0.14" />
      <circle cx="7" cy="16.4" r="0.6" />
      <circle cx="17" cy="16.4" r="0.6" />
    </>
  ),
  /* Gear with hub and a small second cog */
  engineering: (
    <>
      <path d={GEAR} fill="currentColor" fillOpacity="0.14" />
      <circle cx="12" cy="12" r="3.1" />
      <circle cx="12" cy="12" r="0.8" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 5 6v6c0 4.4 3 7.7 7 9 4-1.3 7-4.6 7-9V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  award: (
    <>
      <circle cx="12" cy="9" r="5.5" />
      <path d="M9.2 13.8 8 21l4-2.2L16 21l-1.2-7.2" />
    </>
  ),
  leaf: (
    <>
      <path d="M5 19C5 11 11 5 19 5c0 8-6 14-14 14Z" />
      <path d="M5 19c4-4 7-8 9.5-12.5" />
    </>
  ),
  "hard-hat": (
    <>
      <path d="M4 15.5h16" />
      <path d="M5.5 15.5V13a6.5 6.5 0 0 1 13 0v2.5" />
      <path d="M10.5 7.2V5.5h3v1.7" />
      <path d="M3.5 18h17" />
    </>
  ),
  drum: (
    <>
      <ellipse cx="12" cy="5.5" rx="7" ry="2.4" />
      <path d="M5 5.5v13c0 1.3 3.1 2.4 7 2.4s7-1.1 7-2.4v-13" />
      <path d="M5 10c0 1.3 3.1 2.4 7 2.4s7-1.1 7-2.4M5 14.5c0 1.3 3.1 2.4 7 2.4s7-1.1 7-2.4" />
    </>
  ),
  "jumbo-bag": (
    <>
      <path d="M7 9.5h10l1.2 11.2H5.8L7 9.5Z" />
      <path d="M8.2 9.5 9.5 4.5h5L15.8 9.5" />
      <path d="M9.5 4.5V3M14.5 4.5V3M12 4.5V3" />
    </>
  ),
  "gunny-bag": (
    <>
      <path d="M7.5 8.5h9l1 12.2H6.5L7.5 8.5Z" />
      <path d="M8.5 8.5c0-2 1.5-3.5 3.5-3.5s3.5 1.5 3.5 3.5" />
      <path d="M8 13.5h8M8 17h8" strokeOpacity="0.7" />
    </>
  ),
  download: <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />,
  pause: <path d="M9 6v12M15 6v12" />,
  play: <path d="M8 5.5v13l10-6.5-10-6.5Z" />,
};

type IconProps = {
  name: IconName;
  className?: string;
  strokeWidth?: number;
  title?: string;
};

export function Icon({ name, className = "size-5", strokeWidth = 1.6, title }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      {PATHS[name]}
    </svg>
  );
}
