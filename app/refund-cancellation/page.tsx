import { LegalPage, type LegalSection } from "@/components/sections/LegalPage";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Refund and cancellation",
  description: `How cancellations, returns and refunds work for orders with ${site.legalName}.`,
  path: "/refund-cancellation",
});

const sections: LegalSection[] = [
  {
    title: "Made to order",
    body: [
      `${site.legalName} manufactures ferro alloys and foundry products to your order. Most consignments are produced against a confirmed purchase order, grade, size and packing instruction. Because material is made for a specific buyer, cancellations and refunds are limited and handled case by case.`,
    ],
  },
  {
    title: "Cancellation before production",
    body: [
      "You may request cancellation in writing (email) before production has started and before raw materials have been allocated to your order.",
      [
        `Email ${site.contact.email} with your quote or order reference`,
        "Include company name, product, grade and quantity",
        "We will confirm in writing whether the order can still be cancelled without charge",
      ],
      "If production or packing has already begun, cancellation may not be possible, or a partial charge may apply for work and materials already committed.",
    ],
  },
  {
    title: "Cancellation after dispatch",
    body: [
      "Once goods have left our plant, the order cannot normally be cancelled. Title and risk pass as stated in your order confirmation or invoice. Return freight, if agreed, is usually at the buyer’s cost unless we are at fault.",
    ],
  },
  {
    title: "Returns and quality claims",
    body: [
      "If the material delivered does not match the agreed grade, size or packing, contact us promptly with:",
      [
        "Order / invoice number and delivery details",
        "Photos of packing marks, labels and the material",
        "Any lab report or inspection note you have",
      ],
      "We will investigate against our batch records. Where we confirm a manufacturing or packing error on our side, we will arrange a suitable remedy — replacement, credit or refund — as agreed in writing.",
    ],
  },
  {
    title: "Refunds",
    body: [
      "Approved refunds are processed to the original payer by bank transfer within a commercially reasonable time after written approval. Processing time depends on banking channels and may take several working days after we initiate the transfer.",
      "Website quote or datasheet requests are free enquiries. There is no payment collected through this website for those forms, so no refund applies to form submissions alone.",
    ],
  },
  {
    title: "Force majeure",
    body: [
      "We are not liable for delay or non-performance caused by events beyond our reasonable control, including but not limited to natural disasters, transport disruption, raw-material shortage, labour issues, or government action. In such cases we will discuss revised timelines or cancellation options with you.",
    ],
  },
  {
    title: "How to raise a request",
    body: [
      `Write to ${site.contact.email} or call ${site.contact.phone} (Mon–Sat, 10 am–7 pm). Mark the subject “Cancellation” or “Refund / quality claim” and include your order reference so we can respond quickly.`,
      `${site.legalName}, ${site.contact.address.lines.join(", ")}.`,
    ],
  },
  {
    title: "Legal note",
    body: [
      "This page is general information for buyers using our website and ordering process. Your signed purchase order, order confirmation and applicable Indian law govern the commercial relationship. For a binding position on a specific order, rely on the written terms confirmed for that order.",
    ],
  },
];

export default function RefundCancellationPage() {
  return (
    <LegalPage
      title="Refund and cancellation"
      lead="How we handle order changes, quality claims and refunds for made-to-order material."
      updated="December 2026"
      sections={sections}
    />
  );
}
