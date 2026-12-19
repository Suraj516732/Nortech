import { INDUSTRY_ICON_PATHS, type IndustryIconName } from "@/components/ui/industryIconPaths";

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

type StrokeIconName = Exclude<IconName, IndustryIconName>;

const PATHS: Record<StrokeIconName, React.ReactNode> = {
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

function isIndustryIcon(name: IconName): name is IndustryIconName {
  return name in INDUSTRY_ICON_PATHS;
}

export function Icon({ name, className = "size-5", strokeWidth = 1.6, title }: IconProps) {
  if (isIndustryIcon(name)) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        stroke="none"
        className={className}
        aria-hidden={title ? undefined : true}
        role={title ? "img" : undefined}
        focusable="false"
      >
        {title ? <title>{title}</title> : null}
        <path fillRule="evenodd" d={INDUSTRY_ICON_PATHS[name]} />
      </svg>
    );
  }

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
