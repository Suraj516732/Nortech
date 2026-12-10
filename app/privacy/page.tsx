import { LegalPage, type LegalSection } from "@/components/sections/LegalPage";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy policy",
  description: "How NORTECH Ferro Alloys Pvt. Ltd. collects and uses the information you share through nofal.in.",
  path: "/privacy",
});

const sections: LegalSection[] = [
  {
    title: "Who we are",
    body: [
      `${site.legalName} ("we", "our", "us") is a company registered in India and operates ${site.url}. For any privacy question, email ${site.contact.email}.`,
    ],
  },
  {
    title: "Information we collect",
    body: [
      "When you send a quote, datasheet or contact request we collect the details you enter:",
      [
        "Name, company, work email and phone number",
        "Country, product, grade, quantity and packing preferences",
        "Any message you write",
        "Your consent to our privacy policy (required to submit the form)",
      ],
      "Our server also processes your IP address for a short time to limit abuse of the form.",
    ],
  },
  {
    title: "How we use it",
    body: [
      [
        "To answer your enquiry and prepare quotes, datasheets and orders",
        "To keep the website and forms secure",
        "To improve the website",
      ],
      "We do not sell your personal data.",
    ],
  },
  {
    title: "Service providers",
    body: [
      "Form submissions are stored for our sales team (for example in a spreadsheet connected to this website) and may also be delivered by email through a transactional email provider. Hosting and these providers process data on our behalf only to deliver these services.",
      "Links to other websites, such as LinkedIn or WhatsApp, are governed by those services' own privacy policies.",
    ],
  },
  {
    title: "Cookies",
    body: [
      "We use a small preference cookie / local storage value to remember your cookie choice from the banner on this site.",
      "Essential technical storage is needed for the site to work (for example security and form abuse protection).",
      "We do not use advertising cookies. If we add optional analytics in future, they will run only after you accept cookies in the banner.",
      "You can clear or block cookies in your browser settings, or change your choice by clearing site data for this domain.",
    ],
  },
  {
    title: "Retention",
    body: [
      "We keep enquiry records for as long as needed to handle your request and our business relationship, and as required by law.",
    ],
  },
  {
    title: "Your rights",
    body: [
      `You can ask to access, correct or delete the personal data we hold about you by emailing ${site.contact.email}. We will respond in line with applicable law.`,
    ],
  },
  {
    title: "Security",
    body: ["We use reasonable technical measures to protect your data. No method of transmission over the internet is completely secure."],
  },
  {
    title: "Contact",
    body: [`${site.legalName}, ${site.contact.address.lines.join(", ")}. Email ${site.contact.email}, phone ${site.contact.phone}.`],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      lead="What we collect when you contact us, and how we use it."
      updated="December 2026"
      sections={sections}
    />
  );
}
