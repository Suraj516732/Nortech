import { LegalPage, type LegalSection } from "@/components/sections/LegalPage";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Disclaimer",
  description: "Terms for using the information published on nofal.in by NORTECH Ferro Alloys Pvt. Ltd.",
  path: "/disclaimer",
});

const sections: LegalSection[] = [
  {
    title: "Information only",
    body: [
      `All content on ${site.url} is provided for general information. ${site.legalName} makes no representations or warranties about the accuracy, reliability or completeness of any information on this website.`,
    ],
  },
  {
    title: "Specifications",
    body: [
      "Grades, compositions and packing shown on this website are typical values and may change without notice. Confirm the specification for your order with our team and the datasheet supplied with your quote before making any business decision.",
    ],
  },
  {
    title: "Liability",
    body: [
      "We are not liable for any errors or omissions, or for any loss or damage arising from the display or use of this information.",
    ],
  },
  {
    title: "External links",
    body: ["Links to other websites are provided for convenience and do not imply endorsement of, or responsibility for, their content."],
  },
  {
    title: "Acceptance",
    body: [
      `By using this website you agree to this disclaimer. If you do not agree, please stop using the site. Questions: ${site.contact.email}.`,
    ],
  },
];

export default function DisclaimerPage() {
  return (
    <LegalPage
      title="Disclaimer"
      lead="Terms for using the information on this website."
      updated="November 2026"
      sections={sections}
    />
  );
}
