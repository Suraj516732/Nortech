# NORTECH Admin (blog)

Detachable admin panel for publishing blog posts. It is a **Sanity Studio** — a ready-made editing UI. You do not build forms or login screens yourself; Sanity hosts the editor, and the public website only *reads* published posts.

The public site (`../`) and this admin app are separate. You can deploy them on different URLs (e.g. `nofal.in` + `admin.nofal.in` or Sanity’s free `*.sanity.studio` host).

## One-time setup (about 10 minutes)

1. Create a free account at [sanity.io/manage](https://www.sanity.io/manage) → **Create project** → name it `NORTECH`.
2. Copy the **Project ID**.
   - Live NORTECH project ID: `f8w807c3` (dataset: `production`).
3. In this folder:

```bash
cp .env.example .env
# Paste the Project ID into SANITY_STUDIO_PROJECT_ID
```

4. Install and start the admin:

```bash
cd admin
npm install
npm run dev
```

5. Open the URL shown in the terminal (usually `http://localhost:3333`), sign in with your Sanity account, and create a **Blog post**.

6. On the **website** root, add the same Project ID:

```bash
# ../.env.local
NEXT_PUBLIC_SANITY_PROJECT_ID=yourProjectId
NEXT_PUBLIC_SANITY_DATASET=production
```

7. Restart `npm run dev` on the website. New published posts appear on `/blog` within about a minute (or on refresh after revalidation).

## Invite Radhika / the team

In [sanity.io/manage](https://www.sanity.io/manage) → your project → **Members** → invite by email. They get the same admin UI; no code access needed.

## Deploy the admin (detachable)

**Option A — Sanity’s free host (simplest)**

```bash
cd admin
npm run deploy
```

You get a URL like `https://nortech-admin.sanity.studio`. Bookmark it; that is the permanent admin panel.

**Live Studio (deployed):** https://nortech-admin.sanity.studio

**Option B — your own host (Vercel / Netlify)**

- Root directory: `admin`
- Build: `npm run build`
- Publish: `dist`
- Set `SANITY_STUDIO_PROJECT_ID` and `SANITY_STUDIO_DATASET` in the host’s env

## How posting works

1. Open the admin → **Blog posts** → **Create**
2. Fill title, slug, summary, category, date, cover image, body blocks
3. Keep **Published on the website** on
4. Click **Publish**
5. The live site picks it up on `/blog` and `/blog/your-slug`

Drafts (`Published` off) never show on the public site.

## Without Sanity configured

If `NEXT_PUBLIC_SANITY_PROJECT_ID` is empty, the website keeps using the three seed articles in `../data/blog.ts`. The admin is optional until you are ready.
