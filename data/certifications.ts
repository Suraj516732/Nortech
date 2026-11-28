export type Certification = {
  standard: string;
  year: string;
  scope: string;
};

/** Listed on the current nofal.in header and in the brand guidelines website mockup. */
export const certifications: Certification[] = [
  { standard: "ISO 9001", year: "2015", scope: "Quality management" },
  { standard: "ISO 14001", year: "2015", scope: "Environmental management" },
  { standard: "ISO 45001", year: "2018", scope: "Occupational health & safety" },
];
