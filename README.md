# Adarsh Insulation Company — website

Marketing and lead-generation site for **Adarsh Insulation Company**, Vadodara —
industrial insulation **supplier and contractor** since 1995.

The business sells insulation materials for every major brand _and_ installs
them with its own site crews. The whole site is built around that one
distinction: **one contract, one quotation, one company answerable for the
finished system.** Everything else — the services, the industries, the client
list — supports that claim.

---

## What this is, technically

|            |                                                                                                 |
| ---------- | ----------------------------------------------------------------------------------------------- |
| Framework  | [Astro](https://docs.astro.build) 7, static output (`output: 'static'`)                         |
| Language   | TypeScript, `strict` — no `any` anywhere in `src/`                                              |
| Styling    | Tailwind CSS v4 via `@tailwindcss/vite`, with semantic design tokens in `src/styles/global.css` |
| Content    | Astro content collections + Zod schemas (`src/content.config.ts`)                               |
| Images     | `astro:assets` + sharp — AVIF/WebP, responsive `srcset`, explicit dimensions                    |
| JavaScript | ~2 KB gzipped, in two files: the scroll-reveal layer and the quote form                         |
| Fonts      | Self-hosted Archivo Variable + Inter Variable, subset to latin, preloaded                       |
| Forms      | Web3Forms, behind environment variables. No server, no database, no secrets in the repo         |
| Hosting    | Static. Configs included for Netlify, Vercel and Cloudflare Pages                               |

There is no client-side framework, no router, no analytics and no third-party
script. Pages ship as HTML.

The one third-party embed on the whole site is the Google Maps iframe at the
bottom of `/contact`. It is `loading="lazy"`, so it costs nothing until the
visitor scrolls to it, it is disclosed in the text beside it, and it is the
only origin allowed by the `frame-src` directive in the Content-Security-Policy.

---

## Running it locally

You need **Node.js 22 or newer** and npm. Nothing else.

```bash
npm install          # once
npm run dev          # http://localhost:4321
```

> On Windows, if `node` is not found in a fresh terminal, open a new one — the
> installer adds `C:\Program Files\nodejs` to PATH and existing shells do not
> pick it up until they are restarted.

### All commands

| Command                            | What it does                                                                                 |
| ---------------------------------- | -------------------------------------------------------------------------------------------- |
| `npm run dev`                      | Dev server with hot reload at <http://localhost:4321>                                        |
| `npm run build`                    | Production build into `dist/`                                                                |
| `npm run preview`                  | Serve `dist/` exactly as a host would, at <http://localhost:4321>                            |
| `npm run check`                    | `astro check` — TypeScript and template diagnostics                                          |
| `npm run lint`                     | ESLint, `--max-warnings=0`                                                                   |
| `npm run format`                   | Prettier, writes in place                                                                    |
| `npm run format:check`             | Prettier, read-only                                                                          |
| `npm run verify`                   | `check` + `lint` + `format:check` + `build`. **Run this before every deploy.**               |
| `npm run images:fetch`             | Re-download the stock photographs and regenerate `src/assets/CREDITS.md`                     |
| `npm run images:fetch -- --verify` | Re-check every photograph's author and licence against the Wikimedia API without downloading |

`npm run verify` is the gate. It must be clean — zero TypeScript errors, zero
lint warnings — before anything is deployed.

> **Note on `npm run preview`:** the preview server binds to IPv6. Use
> `http://localhost:4321`, not `http://127.0.0.1:4321`.

---

## Project structure

```
Code/
├── astro.config.mjs            Site URL, static output, sitemap, Tailwind
├── eslint.config.js            Flat config, max-warnings=0
├── netlify.toml                Netlify build + security headers
├── vercel.json                 Vercel build + security headers
├── .env.example                Copy to .env and fill in — never commit .env
│
├── public/                     Served as-is, not processed
│   ├── _headers                Cloudflare Pages security headers
│   ├── robots.txt
│   ├── llms.txt                Short machine-readable company summary
│   ├── llms-full.txt           Full company brief for AI answer engines
│   ├── favicon.svg / .ico
│   ├── icons/                  apple-touch-icon, 192, 512
│   ├── og/                     OpenGraph card + logo
│   └── site.webmanifest
│
├── scripts/
│   ├── image-manifest.json     The curated photo list: source, author, licence
│   ├── fetch-images.mjs        Downloads them, verifies licences, writes CREDITS.md
│   ├── generate-brand-assets.mjs   Favicons, app icons, OG card
│   └── generate-panels.mjs     Branded illustrative panels
│
└── src/
    ├── assets/
    │   ├── CREDITS.md          Generated. Every photo's author + licence
    │   ├── brand/logo-aic.png
    │   └── photos/             16 images, all processed by Astro at build
    │
    ├── data/                   ← THE OWNER'S EDIT SURFACE (see EDITING.md)
    │   ├── company.ts          Name, phones, email, addresses, hours, GST
    │   ├── industries.ts       The 8 sectors + the benefits list
    │   ├── clients.ts          The 22 named clients
    │   ├── brands.ts           Brands supplied + material categories
    │   ├── faqs.ts             Site-wide FAQs
    │   ├── nav.ts              Header and footer navigation
    │   └── icon-keys.ts        Valid pictogram names (typed)
    │
    ├── content.config.ts       Zod schemas for the collections below
    ├── content/
    │   ├── services/           11 Markdown files → 11 pages
    │   └── projects/           4 placeholder project entries
    │
    ├── lib/
    │   ├── seo.ts              Titles, descriptions, canonical URLs
    │   ├── schema.ts           JSON-LD builders
    │   ├── paths.ts            URL normalisation
    │   ├── reveal.ts           The whole motion layer
    │   └── validation.ts       Form rules, shared by the form script
    │
    ├── components/
    │   ├── Seo.astro           <head> metadata
    │   ├── Header.astro        Sticky header, CSS-only mobile menu
    │   ├── Footer.astro        Full NAP, both addresses, GST
    │   ├── MobileActionBar.astro   Call · WhatsApp · Quote, below md
    │   ├── icons/              33 bespoke inline SVG pictograms
    │   ├── ui/                 Button, SectionHeading, Breadcrumbs, Stat, ServiceCard
    │   └── sections/           Hero, PageHeader, FaqAccordion, ContactCta, QuoteForm
    │
    ├── layouts/BaseLayout.astro
    ├── pages/                  11 routes + /services/[slug] × 11
    └── styles/global.css       Design tokens, base layer, utilities, motion
```

---

## Editing the content

**You do not need to touch any component or page to change the site's text.**
Every editable string, phone number, client name, service description and FAQ
lives in `src/data/` or `src/content/`.

See **[EDITING.md](EDITING.md)** — it is written for a non-developer and covers
each file one at a time.

---

## Deploying

The site is static, so any host that serves files will work. Configs for three
are included; pick one.

In all three cases, set these environment variables in the host's dashboard:

| Variable               | Value                                                         |
| ---------------------- | ------------------------------------------------------------- |
| `SITE_URL`             | The real domain, e.g. `https://www.adarshinsulation.com`      |
| `PUBLIC_FORM_ENDPOINT` | `https://api.web3forms.com/submit`                            |
| `PUBLIC_FORM_KEY`      | The Web3Forms access key (free, from <https://web3forms.com>) |

`SITE_URL` feeds canonical tags, OpenGraph URLs, JSON-LD and sitemap.xml. If it
is wrong, search engines index the wrong domain.

### Netlify

1. Connect the repository. `netlify.toml` supplies everything else.
2. Build command `npm run build`, publish directory `dist` — already set.
3. Add the three environment variables, then deploy.
4. Leave **Pretty URLs** on (Site settings → Build & deploy → Post processing).

### Vercel

1. Import the repository. Vercel reads `vercel.json`; the framework preset is
   already declared as `astro`.
2. Add the three environment variables, then deploy.
3. `cleanUrls` and `trailingSlash: false` are set in the config — do not change
   them, they must match `astro.config.mjs`.

### Cloudflare Pages

1. Create a Pages project from the repository.
2. Build command `npm run build`, build output directory `dist`.
3. Set `NODE_VERSION` to `22` alongside the three variables above.
4. `public/_headers` is copied into `dist/` and applies the security headers.

### Anywhere else

`npm run build` and upload `dist/`. Configure the host to serve `about.html` at
`/about` (clean URLs) and copy the headers out of `public/_headers`.

---

## Before going live

Read **[GO-LIVE-CHECKLIST.md](GO-LIVE-CHECKLIST.md)**. It lists the things only
the owner can supply: the real domain, the Web3Forms key, authorised brand
logos, real site photography, and confirmation of which office address is
current.

**[DECISIONS.md](DECISIONS.md)** records why the site is built the way it is —
read it before making structural changes.

---

## Licence and attribution

The photographs are third-party, correctly licensed, and credited in
**[src/assets/CREDITS.md](src/assets/CREDITS.md)**. Several are CC BY or
CC BY-SA, which _require_ that credit to stay published. The site footer links
to it. Do not delete that link while those photographs are in use.

No brand trademarks (Rockwool, Saint-Gobain, Armacell, JSW) are reproduced
anywhere in this repository. The "Brands we supply" strip uses plain text tiles
until the owner supplies authorised logos.
