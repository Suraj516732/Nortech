import type { Metadata, Viewport } from "next";
import { Gabarito, Manrope } from "next/font/google";
import { Providers } from "@/components/layout/Providers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { QuickActions } from "@/components/layout/QuickActions";
import { JsonLd } from "@/components/ui/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { site } from "@/data/site";
import "./globals.css";

const gabarito = Gabarito({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-gabarito",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-manrope",
  display: "swap",
});

const defaultTitle = "Ferro Molybdenum Manufacturer | NORTECH Ferro Alloys, Kanpur";

/** Vercel preview / branch deploys must not index; production on nofal.in may index. */
const isVercelPreview = process.env.VERCEL_ENV === "preview";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: defaultTitle, template: "%s | NORTECH Ferro Alloys" },
  description: site.description,
  applicationName: site.legalName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.legalName,
    title: defaultTitle,
    description: site.description,
    url: "/",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: defaultTitle, description: site.description },
  formatDetection: { telephone: false },
  robots: isVercelPreview
    ? { index: false, follow: false }
    : {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
      },
  keywords: [
    "ferro molybdenum manufacturer",
    "ferro molybdenum supplier India",
    "FeMo manufacturer Kanpur",
    "ferro silicon magnesium",
    "NORMESH inoculants",
    "ferro alloys manufacturer",
    "NORTECH Ferro Alloys",
  ],
};

export const viewport: Viewport = {
  themeColor: "#141414",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${gabarito.variable} ${manrope.variable}`}>
      <head>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <JsonLd data={organizationSchema()} />
        <JsonLd data={websiteSchema()} />
      </head>
      <body>
        {/* Cold-load cover: DOM node (not an <html> attr) so hydration cannot strip it and leave a stuck black screen. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var r=window.matchMedia("(prefers-reduced-motion: reduce)").matches;var s=sessionStorage.getItem("nortech-intro-seen");if(location.pathname!=="/"||r||s)return;var d=document.createElement("div");d.id="nortech-brand-boot";d.setAttribute("aria-hidden","true");d.style.cssText="position:fixed;inset:0;z-index:200;height:100dvh;min-height:100dvh;background:#141414;pointer-events:none;";document.body.appendChild(d);}catch(e){}})();`,
          }}
        />
        <a
          href="#main"
          className="sr-only z-[100] rounded-control bg-charcoal px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <Providers>
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <QuickActions />
        </Providers>
      </body>
    </html>
  );
}
