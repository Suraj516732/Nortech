# Content to-do

Gaps and assumptions in the rebuilt site. Nothing below is shown on the site as a placeholder; each item either uses the best available source (noted) or is hidden until supplied.

## Needs NORTECH confirmation

| Item | Where on the site | Current state |
| --- | --- | --- |
| Spec tables (FeMo Grade 1/2, Nomag 680–812, NORMESH-S/C/B/Sr) | Product pages, `data/products.ts` | Copied from the current nofal.in product pages. Confirm values before launch. |
| NORMESH-B calcium value | NORMESH spec table | nofal.in shows "0.6–1.0% or 1–2%". Confirm whether these are two sub-grades. |
| Packing options (FeMo 100 kg drums / 1 MT jumbo / 50 kg gunny; foundry 25 kg / 50 kg / 1 MT) | Product pages, quote form packing select | From nofal.in. Confirm. |
| Lead time "7–10 working days" | FAQ, packing section | From nofal.in. Confirm it is still accurate for export orders. |
| WhatsApp number | Floating button, contact page | Uses +91 96211 70133. Confirm it is WhatsApp-enabled. |
| Delhi office (214 Antriksh Bhawan, 22 Kasturba Gandhi Marg) | Not shown | Appears on the old site. Only the Kanpur head office is shown. Confirm if Delhi should be added. |
| Ferro vanadium | Not shown | Old FAQ mentions it. Not listed as a product. Confirm. |
| Other client logos (Arora, L&T, JMPI, Amar Udyog, Viraj, MTC) | Not shown | Only the four approved clients are used. Confirm permission before adding more. |
| Certificate copies | Quality page offers "Request certificate copies" | Add PDF copies to `public/certificates/` if they should be downloadable. |
| Grade and size range per product beyond the spec tables (e.g. lump sizes) | Datasheet requests | Not published. Supply datasheet PDFs to enable direct downloads. |
| Blog claims | Blog posts | Removed unsupported claims from the old articles ("40+ countries", "induction furnaces", "leading manufacturer"). Re-add only with evidence. |
| Privacy policy and disclaimer | `/privacy`, `/disclaimer` | Adapted from the old site and updated for the quote form and email provider. Needs legal review. |

## Assets needed

| Item | Notes |
| --- | --- |
| Agency logo masters | `public/brand/*-white.svg` and `*-mono.svg` were produced by swapping fills on the official vectors from the guideline PDF. Replace with agency-supplied files. |
| Brand element and pattern masters | `element.svg` and `pattern*.svg` were extracted from the guideline PDF (pages 25 and 28). Replace with agency masters. |
| Plant photography | The crushing/sizing stage and several section images are stock photos reused from the old site. Replace with real Kanpur plant photos (furnace, ingots, crushing line, lab, packing, dispatch). |
| Team portraits | "Talk to our team" block (Puneet Gupta, Radhika Gupta) is hidden until photos are added to `/public/team` and `photo` is set in `data/site.ts`. |
| Hero video | Not supplied. Hero uses stills with a slow push-in. A short molten-metal loop (MP4/WebM, under 4 MB) could replace slide 1. |
| Product datasheets (PDF) | "Request datasheet" opens the quote form. Add PDFs to switch to direct download. |

## Brand questions for the agency

- Footer logo uses white + scarlet drop on charcoal (`public/brand/logo-*-reverse.svg`, made by swapping the charcoal fill to white on the official vectors). Guideline page 10 shows all-white on charcoal; this variant was requested by the client. Confirm and supply an agency master.
- Header logo heights (32 px mobile, 36 px tablet, 40 px desktop; header 72/80/88 px). The guideline minimum for the horizontal logo is 60 px (page 12), but a slimmer header was requested. Clear space (the "N" height) is kept on every side. Confirm a digital minimum with the agency.
- Scarlet on charcoal has low contrast (about 2.4:1), so scarlet is never used for text on dark sections; white is used instead. Confirm this is acceptable.
- Industries panels: the Steel, Automotive and Foundries photos are only 600 px wide, so they look soft on the large 1440+ panels. Supply 1600 px+ foundry, steel-coil and automotive photos and replace the imports at the top of `data/industries.ts`. The panel number is scarlet on a small white tag because scarlet text on the dark photo would fail AA contrast.
- The floating WhatsApp icon uses WhatsApp's own green (#25D366), which is outside the NORTECH palette. This is a deliberate exception so the icon is recognisable. Confirm with the agency, or switch to white if a strict palette is preferred.

## Technical notes

- The blog is switched off for now. The routes live in `app/_blog/` (the underscore keeps them out of routing). To bring it back: rename `app/_blog` to `app/blog`, add `{ label: "Blog", href: "/blog" }` to `mainNav` and `footerLinks.company` in `data/site.ts`, put `<BlogSection />` back before `<CtaBand />` in `app/page.tsx`, and re-add the blog URLs in `app/sitemap.ts`.

- The quote API rate limit (5 requests per 10 minutes per IP) is in memory. On serverless hosting it resets per instance. Use a shared store (e.g. Upstash Redis) if spam becomes a problem.
- Email delivery requires `RESEND_API_KEY` and `QUOTE_FROM_EMAIL` on a domain verified in Resend (see `.env.example`).
