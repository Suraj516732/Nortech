export type Certification = {
  standard: string;
  year: string;
  /** Short subject for cards / empty preview (e.g. Quality). */
  subject: string;
  /** Longer scope line used elsewhere on the site. */
  scope: string;
  /**
   * Preview scan/photo for the About page.
   * Drop in `/public/images/certifications/` e.g. `/images/certifications/iso-9001.jpg`.
   */
  image?: string;
  /**
   * Full certificate PDF opened on click.
   * Drop in `/public/certificates/` e.g. `/certificates/iso-9001.pdf`.
   */
  pdf?: string;
  /** Only set when confirmed — never invent. */
  body?: string;
  number?: string;
  validUntil?: string;
};

/** About page section where certificate scans / PDFs live. */
export const CERTIFICATIONS_HREF = "/about#certifications";

export function certificationId(standard: string) {
  return standard.toLowerCase().replace(/\s+/g, "-");
}

/** Deep-link to a specific cert on About (activates that card in CertificationsSection). */
export function certificationHref(cert?: Pick<Certification, "standard">) {
  if (!cert) return CERTIFICATIONS_HREF;
  return `/about#${certificationId(cert.standard)}`;
}

/** Contact fallback used until the certificate PDF is dropped into `/public/certificates/`. */
export const CERTIFICATE_REQUEST_HREF = "/contact?intent=quote#quote";

/** PDF path when the file is published; otherwise the enquiry form, same as datasheet downloads. */
export function certificateDownloadHref(cert: Pick<Certification, "pdf">) {
  return cert.pdf ?? CERTIFICATE_REQUEST_HREF;
}

export function certificateDownloadName(cert: Pick<Certification, "pdf" | "standard" | "year">) {
  if (!cert.pdf) return undefined;
  return cert.pdf.split("/").pop() ?? `${certificationId(cert.standard)}-${cert.year}.pdf`;
}

/** Listed on the current nofal.in header and in the brand guidelines website mockup. */
export const certifications: Certification[] = [
  {
    standard: "ISO 9001",
    year: "2015",
    subject: "Quality",
    scope: "Quality management",
    // image: "/images/certifications/iso-9001.jpg",
    // pdf: "/certificates/iso-9001.pdf",
    // body: "",
    // number: "",
    // validUntil: "",
  },
  {
    standard: "ISO 14001",
    year: "2015",
    subject: "Environment",
    scope: "Environmental management",
    // image: "/images/certifications/iso-14001.jpg",
    // pdf: "/certificates/iso-14001.pdf",
  },
  {
    standard: "ISO 45001",
    year: "2018",
    subject: "Health & safety",
    scope: "Occupational health & safety",
    // image: "/images/certifications/iso-45001.jpg",
    // pdf: "/certificates/iso-45001.pdf",
  },
];
