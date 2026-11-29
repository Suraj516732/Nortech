import { useId } from "react";

const CX = 100;
const CY = 100;

/** Five-point star centred on (x, y), pointing away from the seal centre. */
function star(x: number, y: number, rotateDeg: number, outer = 6.2, inner = 2.6) {
  const pts: string[] = [];
  for (let i = 0; i < 10; i += 1) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI / 5) * i - Math.PI / 2 + (rotateDeg * Math.PI) / 180;
    pts.push(`${(x + r * Math.cos(a)).toFixed(2)} ${(y + r * Math.sin(a)).toFixed(2)}`);
  }
  return `M${pts.join("L")}Z`;
}

/** Seven stars along the top of the band, between the two outer rings (angles are clockwise from +x, y down). */
const STARS = (() => {
  const count = 7;
  const from = 205;
  const to = 335;
  const radius = 73;
  return Array.from({ length: count }, (_, i) => {
    const deg = from + ((to - from) * i) / (count - 1);
    const rad = (deg * Math.PI) / 180;
    return star(CX + radius * Math.cos(rad), CY + radius * Math.sin(rad), deg + 90);
  });
})();

/** Bottom arc for the lettering, left to right, baseline on radius 78 (letters point to the centre). */
const TEXT_ARC = (() => {
  const r = 78;
  const a = (205 * Math.PI) / 180;
  const x = (CX + r * Math.cos(a)).toFixed(2);
  const xEnd = (CX - r * Math.cos(a)).toFixed(2);
  const y = (CY + r * Math.sin(a)).toFixed(2);
  return `M${x} ${y}A${r} ${r} 0 1 0 ${xEnd} ${y}`;
})();

/**
 * "ISO certified company" stamp, drawn as one vector: double outer ring, stars along the top, the lettering around
 * the bottom, and a globe with a large ISO in the middle. Rings, globe and lettering follow `currentColor` (charcoal on
 * light, white on dark); the stars and the inner ring are NORTECH scarlet.
 */
export function IsoSeal({ className = "size-24" }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const hole = `${uid}-hole`;
  const clip = `${uid}-clip`;
  const arc = `${uid}-arc`;

  return (
    <svg viewBox="0 0 200 200" className={`shrink-0 ${className}`} fill="none" aria-hidden="true">
      <defs>
        <path id={arc} d={TEXT_ARC} />
        <clipPath id={clip}>
          <circle cx={CX} cy={CY} r="51" />
        </clipPath>
        {/* Knocks the globe lines out behind the ISO letters */}
        <mask id={hole} maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="200">
          <rect width="200" height="200" fill="#fff" />
          <rect x="55" y="79" width="90" height="42" rx="3" fill="#000" />
        </mask>
      </defs>

      {/* Outer rings */}
      <circle cx={CX} cy={CY} r="96" stroke="currentColor" strokeWidth="3" />
      <circle cx={CX} cy={CY} r="89.5" stroke="currentColor" strokeWidth="1.2" />

      {/* Stars */}
      {STARS.map((d, i) => (
        <path key={i} d={d} fill="#A21A1A" />
      ))}

      {/* Lettering along the bottom */}
      <text
        fill="currentColor"
        className="font-display"
        style={{ fontSize: 15.5, fontWeight: 700, letterSpacing: "0.09em" }}
      >
        <textPath href={`#${arc}`} startOffset="50%" textAnchor="middle">
          ISO CERTIFIED COMPANY
        </textPath>
      </text>

      {/* Globe */}
      <circle cx={CX} cy={CY} r="56" stroke="currentColor" strokeWidth="1.6" />
      <circle cx={CX} cy={CY} r="51" stroke="#A21A1A" strokeWidth="1.6" />
      <g clipPath={`url(#${clip})`} mask={`url(#${hole})`} stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.85">
        <line x1="100" y1="46" x2="100" y2="154" />
        <ellipse cx="100" cy="100" rx="21" ry="52" />
        <ellipse cx="100" cy="100" rx="39" ry="52" />
        <line x1="46" y1="100" x2="154" y2="100" />
        <path d="M50 76Q100 62 150 76" />
        <path d="M50 124Q100 138 150 124" />
        <path d="M58 58Q100 50 142 58" />
        <path d="M58 142Q100 150 142 142" />
      </g>
      <text
        x="100"
        y="116"
        textAnchor="middle"
        fill="currentColor"
        className="font-display"
        style={{ fontSize: 46, fontWeight: 800, letterSpacing: "-0.01em" }}
      >
        ISO
      </text>
    </svg>
  );
}
