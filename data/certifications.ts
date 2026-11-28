export type Certification = {
  standard: string;
  year: string;
  scope: string;
  /**
   * Photo or scan of the real certificate, shown on the About page. Drop the file in /public/images/certifications/
   * and set the path here, e.g. "/images/certifications/iso-9001.jpg". Until then a document placeholder is shown.
   */
  image?: string;
};

/** Listed on the current nofal.in header and in the brand guidelines website mockup. */
export const certifications: Certification[] = [
  { standard: "ISO 9001", year: "2015", scope: "Quality management" },
  { standard: "ISO 14001", year: "2015", scope: "Environmental management" },
  { standard: "ISO 45001", year: "2018", scope: "Occupational health & safety" },
];
