# Decisions and assumptions

Why this site is built the way it is. Read this before making structural
changes — several of these choices are load-bearing and look arbitrary until
you know what they are protecting.

Written during the build, in the order the decisions came up.

---

## Toolchain

### Node 26 LTS, installed via winget

Node.js was not present on the machine. Installed `OpenJS.NodeJS.LTS`
(26.14.0). The deploy configs pin `NODE_VERSION = 22` instead, because that is
the newest LTS all three target hosts support today. The build is
version-agnostic; nothing depends on a Node 26 feature.

### npm, not pnpm

The brief preferred pnpm. `corepack` — the usual way to enable it — was removed
from Node in version 25, so `corepack enable pnpm` is not available on this
machine. Rather than install pnpm globally and add a dependency on the
maintainer's environment, the project uses npm, which ships with Node.
`package-lock.json` is committed.

### No git repository

Git is not installed on the build machine, so the project was not initialised as
a repository. A correct `.gitignore` is committed so `git init` works cleanly
whenever git is available. `.env` and every `.env.*` except `.env.example` are
ignored.

### `eslint-plugin-jsx-a11y` dropped

It conflicts with ESLint 10 on peer dependencies, and there is no JSX in this
stack — the site is Astro templates and plain TypeScript. Accessibility is
enforced by `eslint-plugin-astro`'s a11y rules plus manual keyboard and
screen-reader review, which is what actually catches problems. The omission is
documented in `eslint.config.js` so nobody re-adds it by reflex.

---

## Architecture

### Static output, no adapter

There is no feature on this site that needs a server. The quote form posts
directly to Web3Forms from the browser. Static output means the site can be
hosted anywhere, costs nothing to run, cannot be taken down by a traffic spike,
and has no server-side attack surface at all.

### `trailingSlash: 'never'` + `build.format: 'file'`

One canonical URL per page: `/about`, never `/about/` and never `/about.html`.
All three target hosts serve `about.html` at `/about` by default.

**Consequence worth knowing:** during the build, `Astro.url.pathname` is the
_output file_ path (`/about.html`), not the URL the page is served at. Anything
derived from it must be normalised first — that is what `src/lib/paths.ts`
exists for, and both the canonical tags and the `aria-current` nav state depend
on it. Without it, canonical tags contradict sitemap.xml and the active-page
highlight silently never matches.

### Two JavaScript files, total

- The motion layer (scroll reveals, counters, pictogram drawing), started on
  `requestIdleCallback`.
- The quote form enhancement.

The mobile menu is a hidden checkbox and a label. The FAQ accordion is native
`<details>`. Neither costs a byte of JavaScript. There is no client-side router,
no analytics, no chat widget, no font loader.

The one third-party embed anywhere on the site is the Google Maps iframe at the
bottom of `/contact`. A local contractor's contact page is one of the few places
an embedded map genuinely earns its weight, so it stays — but it is
`loading="lazy"` so it costs nothing before the visitor scrolls to it, it is
disclosed in the text beside it, and it is the only origin permitted by
`frame-src`. Its URL is generated from whichever address is marked
`isPrimary: true`, so it follows the address decision automatically.

### Content collections for services and projects, TypeScript for everything else

Services and projects have body prose, so they are Markdown with Zod-validated
frontmatter. Company facts, clients, industries, brands and FAQs are lists with
no prose, so they are typed TypeScript — which means the editor autocompletes
them and a typo is a build error rather than a blank space on the page.

`src/data/icon-keys.ts` exists purely so that an invalid `icon:` value in a
service file fails `npm run check` instead of rendering nothing.

---

## Design

### The palette came from the company's own logo, not from a trend

The logo in the company profile document was colour-sampled: navy `#06387F` and
safety orange `#F85C00`. Those became the `brand-*` and `accent-*` ramps. The
site therefore matches the letterhead, the vehicles and the existing signage
rather than looking like a generic template.

**Contrast constraint, recorded in `global.css`:** `accent-500` on white is
3.2:1. That passes WCAG AA for large text, rules and icons, and fails for body
text. Orange is used for headings, underline rules, icon fills and large
numerals; white text on orange requires `accent-700` or darker. This is why the
orange appears where it does and not elsewhere.

### Explicitly avoided

The brief asked for the opposite of generic AI output, so these were ruled out
up front: purple-to-blue gradients, the three-identical-cards hero, stock
"handshake" and "team meeting" photography, and copy that says _committed to
excellence_. The identity instead uses blueprint grid hairlines, a diagonal
hazard-stripe motif taken from the logo's orange, section reference numerals
(`04 / WHY INSULATE`), and a navy duotone treatment over the photographs so a
mixed-source stock set reads as one deliberate collection.

### Archivo Variable + Inter Variable, self-hosted

A sturdy grotesk for display and an engineering-legible face for body text.
Self-hosted and subset to latin, with the two woff2 files preloaded. The
preload `href` is imported with Vite's `?url` so it always matches the hashed
filename the CSS actually requests — a hard-coded path would silently preload a
file that no longer exists and cost a round trip rather than saving one.

### Mobile action bar

Below `md`, a fixed bar with Call, WhatsApp and Get a quote. The body reserves
its height with `padding-bottom: var(--action-bar-height)` so it never covers
content and never causes layout shift.

---

## Motion

All reveals are `opacity` and `transform` only, so they cannot move layout and
cost no layout work during interaction. One `IntersectionObserver` drives
everything.

Two behaviours are worth knowing because they look like bugs otherwise:

- **Pictograms are only "armed" for the draw-on animation if they are below the
  fold when the script runs.** The stroke-dash trick makes an icon invisible
  until it animates; an icon already on screen would flash as an empty box. So
  on-screen icons are left alone and drawn normally.
- **Stagger delays are `data-reveal-step` attributes, not inline `style`.**
  This is what lets the shipped CSP use `style-src 'self'` with no
  `unsafe-inline`. If you add a new staggered grid, use the attribute.

Everything short-circuits under `prefers-reduced-motion: reduce`, and a
`@media (scripting: none)` rule reveals all content when JavaScript is off.

---

## Security

### A CSP with no `unsafe-inline`, and what it cost

`script-src 'self'; style-src 'self'` — no inline scripts, no inline styles, no
hashes to maintain across builds. Getting there required two deliberate
changes:

- `vite.build.assetsInlineLimit: 0` and `build.inlineStylesheets: 'never'`, so
  Astro emits every script and stylesheet as a separate same-origin file
  instead of inlining the small ones.
- Replacing 118 inline `style="--reveal-delay: …"` attributes with
  `data-reveal-step` attributes and matching CSS rules.

The build is verified to contain zero `<style>` blocks, zero inline `<script>`
bodies and zero `style=` attributes.

**If you add a third-party script** — analytics, a chat widget, a map embed —
you must add its origin to the CSP in all three of `netlify.toml`,
`vercel.json` and `public/_headers`, or the browser will block it silently.

### Form handling

Web3Forms, posted directly from the browser. The access key is a _public_
submission token by design, but it is still read from `PUBLIC_FORM_KEY` rather
than committed, so the owner can rotate it without a code change.

Anti-spam is layered: a honeypot field, a minimum fill time of 2.5 seconds, and
whatever rate limiting the endpoint applies. None of these replace server-side
validation, which is Web3Forms' responsibility.

**When the key is absent the form says so and points at the phone number.** It
does not silently pretend to submit. This matters because the site will be
deployed before the key exists.

---

## SEO, and writing for answer engines

Answer engines quote sentences, not pages. So:

- Every page opens with a sentence that states the entity, the service and the
  place explicitly — "Adarsh Insulation Company supplies and installs
  industrial insulation in Vadodara, Gujarat" — rather than a slogan.
- `entitySentence()` in `src/lib/seo.ts` generates that sentence from company
  data, so it is identical in meta descriptions, `llms.txt` and the structured
  data. Consistency across those three is what makes a fact citable.
- `llms.txt` and `llms-full.txt` are hand-written, not generated. The full file
  includes a disambiguation section, because at least one other firm trades
  under a similar name.
- JSON-LD uses stable `@id` values (`/#business`, `/#website`) so nodes can
  reference each other instead of being repeated.
- The GST number is published as `identifier` and `vatID` on the business node.
  For an Indian B2B contractor this is a genuine trust and verification signal,
  not decoration.

---

## Imagery

### Licensing, verified rather than assumed

All photographs come from Wikimedia Commons under CC0, Public Domain, CC BY or
CC BY-SA. NonCommercial and NoDerivatives licences are rejected by the
pipeline — a commercial site cannot use them.

`scripts/fetch-images.mjs` re-reads each file's author and licence **live from
the Commons API** on every run and fails hard if they disagree with
`scripts/image-manifest.json`. This was added after one author was recorded
from memory and turned out to be wrong. `npm run images:fetch -- --verify`
re-checks everything without downloading.

### Curation was manual

Around thirty candidates were reviewed on rendered contact sheets. Rejected:
anything with identifiable faces, watermarks, third-party company branding,
derelict or unsafe-looking plant, and anything asbestos-related. One otherwise
good chimney photograph was **cropped** to remove another company's name
painted on a stack; the crop and its reason are recorded in the manifest and in
`CREDITS.md`.

One image — the acoustic insulation panel — is originally drawn artwork rather
than a photograph, because no adequately licensed photograph of acoustic
insulation work exists on Commons. Generating a branded panel was preferred to
using a loosely related photograph that would misrepresent the work.

### No brand or client logos, anywhere

Rockwool, ROXUL, Saint-Gobain, Armacell and JSW are registered trademarks. They
are rendered as monochrome text tiles. The same applies to the 22 named
clients. Nothing was scraped, downloaded or hotlinked.

---

## Open assumptions

These were decided in the absence of an answer and should be confirmed. Each
has a corresponding item in `GO-LIVE-CHECKLIST.md`.

| Assumption                                                           | Why                                               | Risk if wrong                                                            |
| -------------------------------------------------------------------- | ------------------------------------------------- | ------------------------------------------------------------------------ |
| **Vasna is the current office**, Gotri is secondary                  | The company profile lists Vasna first             | Customers sent to the wrong address; wrong address in Google's index     |
| `https://www.adarshinsulation.com` is the domain                     | No domain was supplied                            | Canonical tags, OG URLs, JSON-LD and sitemap all point at the wrong host |
| The 22 clients may be named publicly                                 | They appear in the company's own profile document | A client objects to being named by a contractor                          |
| "100+ industries served" is accurate                                 | Stated in the company profile                     | An unsupportable claim on a B2B site                                     |
| The site is Vadodara-first, Gujarat-wide, Western India at the edges | Service area in the profile                       | Weak local ranking, or wasted enquiries from out of area                 |
