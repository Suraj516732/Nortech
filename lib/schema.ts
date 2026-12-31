import { certifications } from "@/data/certifications";
import { productHref, products, type Product } from "@/data/products";
import { site } from "@/data/site";

const orgId = `${site.url}/#organization`;
const websiteId = `${site.url}/#website`;

/** Absolute URL helper for schema payloads (passes through already-absolute URLs). */
export function absoluteUrl(path: string) {
  if (/^https?:\/\//i.test(path)) return path;
  return new URL(path, site.url).toString();
}

/**
 * Sitewide entity graph for SEO / AEO / GEO.
 * ManufacturingBusiness helps local + generative engines place NORTECH as a Kanpur plant, not a trader.
 */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ManufacturingBusiness"],
    "@id": orgId,
    name: site.legalName,
    alternateName: [site.name, "NORTECH Ferro Alloys", "nofal"],
    url: site.url,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/brand/logo-primary.svg"),
    },
    image: absoluteUrl("/opengraph-image"),
    description: site.description,
    slogan: site.tagline,
    foundingDate: String(site.foundedYear),
    parentOrganization: { "@type": "Organization", name: site.parentGroup },
    email: site.contact.email,
    telephone: site.contact.phone.replace(/\s/g, ""),
    // Only confirmed profiles — placeholders must not enter Rich Results.
    sameAs: [site.social.linkedin],
    knowsAbout: [
      "Ferro Molybdenum",
      "Ferro Silicon Magnesium",
      "NORMESH inoculants",
      "Noble ferro alloys",
      "Ductile iron nodularisers",
      "Steelmaking alloys",
      "Foundry alloys",
    ],
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "Place", name: "Worldwide" },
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
    location: [site.contact.address, site.contact.regionalOffice].map((office) => ({
      "@type": "Place",
      name: `${site.legalName} — ${office.label}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: office.street,
        addressLocality: office.locality,
        addressRegion: office.region,
        postalCode: office.postalCode,
        addressCountry: office.country,
      },
    })),
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: site.contact.phone.replace(/\s/g, ""),
        email: site.contact.email,
        availableLanguage: ["English", "Hindi"],
        areaServed: ["IN", "Worldwide"],
        hoursAvailable: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: "10:00",
          closes: "19:00",
        },
      },
    ],
    makesOffer: products.map((product) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Product",
        "@id": `${absoluteUrl(productHref(product))}#product`,
        name: product.name,
        url: absoluteUrl(productHref(product)),
      },
      url: absoluteUrl(productHref(product)),
      businessFunction: "https://schema.org/Sell",
      seller: { "@id": orgId },
    })),
  };
}

/** WebSite node — helps search and answer engines understand the official site. */
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    url: site.url,
    name: site.legalName,
    alternateName: site.name,
    description: site.description,
    inLanguage: "en-IN",
    publisher: { "@id": orgId },
    about: { "@id": orgId },
  };
}

/** Product detail schema with quote offer (no invented prices). */
export function productSchema(product: Product) {
  const url = absoluteUrl(productHref(product));
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name: product.name,
    description: product.summary,
    category: "Ferro alloys",
    image: absoluteUrl(product.image.bag),
    url,
    brand: {
      "@type": "Brand",
      name: product.key === "normesh" ? "NORMESH" : "NORTECH",
    },
    manufacturer: { "@id": orgId },
    countryOfOrigin: {
      "@type": "Country",
      name: "India",
    },
    material: product.name,
    audience: {
      "@type": "BusinessAudience",
      audienceType: product.audience,
    },
    ...(product.specs
      ? {
          additionalProperty: product.specs.rows.map((row) => ({
            "@type": "PropertyValue",
            name: row.grade,
            value: row.values.map((value, i) => `${product.specs!.columns[i]} ${value}`).join(", "),
          })),
        }
      : {}),
    offers: {
      "@type": "Offer",
      url: absoluteUrl(`/contact?product=${product.key}#quote`),
      availability: "https://schema.org/InStock",
      businessFunction: "https://schema.org/Sell",
      priceCurrency: "INR",
      seller: { "@id": orgId },
      itemCondition: "https://schema.org/NewCondition",
    },
  };
}

/** Blog post schema — BlogPosting is preferred for article rich results. */
export function blogPostingSchema(post: {
  title: string;
  excerpt: string;
  date: string;
  image: string;
  slug: string;
}) {
  const url = absoluteUrl(`/blog/${post.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    image: absoluteUrl(post.image),
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    author: { "@type": "Organization", name: site.legalName, "@id": orgId },
    publisher: { "@id": orgId },
    inLanguage: "en-IN",
  };
}

/** Collection page for /products. */
export function productCollectionSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${absoluteUrl("/products")}#collection`,
    name: "NORTECH ferro alloy products",
    description:
      "Ferro Molybdenum for steelmakers, Ferro Silicon Magnesium and NORMESH inoculants for foundries — manufactured in Kanpur.",
    url: absoluteUrl("/products"),
    isPartOf: { "@id": websiteId },
    about: { "@id": orgId },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: products.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(productHref(product)),
        name: product.name,
      })),
    },
  };
}
