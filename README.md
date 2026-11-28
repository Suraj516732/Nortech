# NORTECH Ferro Alloys website (nofal.in)

Next.js 16 (App Router) + TypeScript, Tailwind CSS v4, Framer Motion, Lenis, react-hook-form + zod.

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # production build
npm start        # serve the production build
```

## Where to edit things

| I want to change... | Edit this |
| --- | --- |
| Company facts, contact, nav, stats, leadership | `data/site.ts` |
| Products, specs, packing, product FAQs | `data/products.ts` |
| Process stages / quality checks | `data/process.ts`, `data/quality.ts` |
| Industries, home FAQ | `data/industries.ts`, `data/faq.ts` |
| Blog (switched off, see `docs/content-todo.md`) | `data/blog.ts`, `app/_blog/` |
| Certifications, client logos | `data/certifications.ts`, `data/clients.ts` |
| Colours, fonts, type scale, utilities | `app/globals.css` (`@theme` block; Tailwind v4 has no `tailwind.config`) |
| Logo, brand pattern, brand element | `components/brand/*`, files in `public/brand/` |
| Pages | `app/**/page.tsx` |
| Quote form fields and validation | `components/form/*`, `lib/quote-schema.ts` |
| Quote email delivery | `app/api/quote/route.ts` |

Specs are optional per product. If a product has no `specs`, its page shows "Request datasheet" instead of a table.
Open content questions are tracked in `docs/content-todo.md`.

## Brand rules in code

- Colours: only charcoal `#141414`, white, scarlet `#A21A1A` (hover `#951818`) and the `#F4F4F4` tint. The default Tailwind palette is disabled.
- Fonts: Gabarito (headings, 500/700) and Manrope (body, 400/600) via `next/font`.
- Logo: always use `<Logo variant tone />`. Never redraw it. Clear space equals the height of the "N".

## Quote form email

Copy `.env.example` to `.env.local` and set `RESEND_API_KEY` and `QUOTE_FROM_EMAIL` (a sender on a domain verified in Resend). Requests go to `QUOTE_TO_EMAIL` (default `contact@nofal.in`).
Without keys, development logs the request to the console; production shows an honest "temporarily unavailable" message.

## Deploy

Recommended: Vercel. Import the repo, set the environment variables from `.env.example`, and deploy. Any Node 20+ host also works with `npm run build && npm start`.
After deploy, set `NEXT_PUBLIC_SITE_URL=https://nofal.in` so canonical links, the sitemap and Open Graph images use the production domain.
