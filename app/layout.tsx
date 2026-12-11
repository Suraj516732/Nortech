import type { Metadata, Viewport } from "next";
import { Gabarito, Manrope } from "next/font/google";
import { Providers } from "@/components/layout/Providers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { QuickActions } from "@/components/layout/QuickActions";
import { JsonLd } from "@/components/ui/JsonLd";
import { certifications } from "@/data/certifications";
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

const defaultTitle = "NORTECH Ferro Alloys | Ferro molybdenum, FeSiMg & NORMESH inoculants manufacturer";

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
};

export const viewport: Viewport = {
  themeColor: "#141414",
  width: "device-width",
  initialScale: 1,
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: site.legalName,
  alternateName: site.name,
  url: site.url,
  logo: `${site.url}/brand/logo-primary.svg`,
  description: site.description,
  slogan: site.tagline,
  foundingDate: String(site.foundedYear),
  parentOrganization: { "@type": "Organization", name: site.parentGroup },
  email: site.contact.email,
  telephone: site.contact.phone.replace(/\s/g, ""),
  sameAs: [
    site.social.linkedin,
    site.social.instagram,
    site.social.youtube,
    site.social.twitter,
    site.social.facebook,
  ],
  hasCredential: certifications.map((cert) => ({
    "@type": "EducationalOccupationalCredential",
    name: `${cert.standard}:${cert.year}`,
    credentialCategory: cert.scope,
  })),
  address: {
    "@type": "PostalAddress",
    streetAddress: site.contact.address.street,
    addressLocality: site.contact.address.locality,
    addressRegion: site.contact.address.region,
    postalCode: site.contact.address.postalCode,
    addressCountry: site.contact.address.country,
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: site.contact.phone.replace(/\s/g, ""),
    email: site.contact.email,
    availableLanguage: ["English", "Hindi"],
    hoursAvailable: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "19:00",
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${gabarito.variable} ${manrope.variable}`}>
      <head>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <JsonLd data={organizationJsonLd} />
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
