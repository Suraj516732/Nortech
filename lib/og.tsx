import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const ELEMENT_PATH =
  "M42 0C20 0 0 17 0 40V473C0 495 18 513 40 513H340.5L298.5 471L256.5 429H84V143.5L453.5 513H571L66.5 7C59 2 51 0 42 0Z";

let assets: ReturnType<typeof readAssets> | undefined;

async function readAssets() {
  const root = process.cwd();
  const [bold, medium, logo] = await Promise.all([
    readFile(join(root, "assets/fonts/Gabarito-Bold.ttf")),
    readFile(join(root, "assets/fonts/Gabarito-Medium.ttf")),
    readFile(join(root, "public/brand/logo-secondary-white.svg"), "base64"),
  ]);
  return { bold, medium, logo: `data:image/svg+xml;base64,${logo}` };
}

function loadAssets() {
  assets ??= readAssets();
  return assets;
}

/** Shared social card: charcoal ground, white secondary logo, cropped scarlet brand element. */
export async function ogImage({ eyebrow, title }: { eyebrow: string; title: string }) {
  const { bold, medium, logo } = await loadAssets();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#141414",
          padding: "72px 80px",
          position: "relative",
          fontFamily: "Gabarito",
          color: "#ffffff",
        }}
      >
        <svg
          viewBox="0 0 572 513"
          width="620"
          height="556"
          style={{ position: "absolute", right: -120, bottom: -150 }}
        >
          <path d={ELEMENT_PATH} fill="#A21A1A" />
        </svg>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} width={322} height={54} alt="" />
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 820 }}>
          <div style={{ display: "flex", alignItems: "center", fontSize: 24, fontWeight: 500, letterSpacing: 3, color: "rgba(255,255,255,0.75)", textTransform: "uppercase" }}>
            <div style={{ width: 40, height: 3, background: "#A21A1A", marginRight: 18 }} />
            {eyebrow}
          </div>
          <div style={{ marginTop: 22, fontSize: title.length > 48 ? 60 : 72, fontWeight: 700, lineHeight: 1.05 }}>{title}</div>
        </div>
        <div style={{ display: "flex", fontSize: 24, fontWeight: 500, color: "rgba(255,255,255,0.75)" }}>
          We Manufacture, Not Just Supply. · nofal.in
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Gabarito", data: bold, weight: 700, style: "normal" },
        { name: "Gabarito", data: medium, weight: 500, style: "normal" },
      ],
    },
  );
}
