# Editing the website

This guide is for whoever maintains the content of the Adarsh Insulation
Company website. It assumes **no programming knowledge**.

Everything on the site that you might want to change — a phone number, a
service description, a client name, an FAQ answer — lives in a plain text file
inside two folders:

```
src/data/        business facts and lists
src/content/     the service pages and project entries
```

You never need to open anything else.

---

## How this works, in one minute

1. Open the file, change the words between the quote marks, save it.
2. Run `npm run verify` in a terminal from the project folder.
3. If it prints no errors, push the change. The site rebuilds and goes live.

If `npm run verify` reports an error, **the change is not safe to publish**.
Read what it says — it usually names the exact file and line. The most common
causes are a missing comma, a missing quote mark, or a missing closing bracket.

### Two rules that prevent almost every mistake

- **Keep the punctuation.** Quote marks `'` `"`, commas `,`, curly brackets
  `{ }` and square brackets `[ ]` are structure, not text. Change the words
  between them, leave them where they are.
- **If a word in your text has an apostrophe** — _company's_, _don't_ — and the
  text is wrapped in single quotes `'...'`, change the wrapper to double quotes
  `"..."`. Otherwise the apostrophe ends the text early.

---

## 1. Company details — `src/data/company.ts`

This is the single source of truth. A phone number changed here changes
everywhere it appears: the header, the footer, the mobile call button, the
contact page, the quote form, the WhatsApp link and the structured data that
Google reads.

What you will find in it:

| What             | Looks like                              | Notes                                                                                                                                                       |
| ---------------- | --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Founding year    | `export const FOUNDED_YEAR = 1995;`     | "30+ years" is calculated from this. It never goes stale and must never be hard-coded elsewhere.                                                            |
| Phone numbers    | `PHONES`                                | Each has a `label`, an `e164` number (`+919662158810` — no spaces) and a `display` number (`+91 96621 58810`). **Both must be changed together.**           |
| Email            | `email: 'adarshinsulationco@gmail.com'` |                                                                                                                                                             |
| Addresses        | `ADDRESSES`                             | Two entries, `vasna` and `gotri`. The one with `isPrimary: true` is used as the main address everywhere. To swap them, move `isPrimary: true` to the other. |
| Opening hours    | `OPENING_HOURS`                         | Mon–Sat 9:00–18:00, Sunday closed. Shown in the footer _and_ sent to Google as structured data.                                                             |
| GST number       | `gstin: '24EUSPS8005P1Z0'`              | Appears in the footer and in the business structured data.                                                                                                  |
| WhatsApp         | `whatsapp`                              | `number` is the digits only; `prefilled` is the message that appears already typed when a customer taps the button.                                         |
| Founder          | `founder`                               | Mr. Sadanand Chandaya Shetty, 1995.                                                                                                                         |
| Primary contact  | `primaryContact`                        | Prashant Shetty.                                                                                                                                            |
| Service area     | `serviceArea`                           | The towns and districts listed on the contact page and sent to search engines.                                                                              |
| Headline numbers | `stats`                                 | The animated counters ("30+ years", "100+ industries"). Each has a `value`, a `suffix` and a `label`.                                                       |

### Changing a phone number

Find this, and change **both** lines:

```ts
{ label: 'Primary', e164: '+919662158810', display: '+91 96621 58810' },
```

`e164` is what the phone dials. `display` is what the visitor reads. If they
disagree, the button calls the wrong number.

---

## 2. Service pages — `src/content/services/`

One file per service, eleven in total. Each file becomes its own page at
`/services/<file-name>`, so **renaming a file changes that page's web address**
and breaks any existing link to it. Don't rename unless you mean to.

Each file has a settings block at the top between two `---` lines, then the
page's body text below it.

```markdown
---
title: Acoustic Insulation
order: 2
featured: true
icon: acoustic-waves
image: ../../assets/photos/acoustic-insulation.jpg
imageAlt: A description of the photo, for screen readers and search engines
summary: >-
  Two or three sentences that answer "what is this and who is it for?"
  immediately. This is what shows on the services grid and what Google and
  AI assistants quote.
bullets:
  - A specific thing we do
  - Another specific thing we do
materials:
  - Mineral wool
finishes:
  - Aluminium cladding
relatedIndustries: [petrochemical, chemical]
faqs:
  - question: How much noise reduction can I expect?
    answer: The answer, in two or three sentences.
---

The body of the page goes here, as ordinary paragraphs.
```

| Setting                 | What it does                           | Rules                                                                                           |
| ----------------------- | -------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `title`                 | The page heading and the card title    |                                                                                                 |
| `order`                 | Position in the services list          | A number. Lower comes first.                                                                    |
| `featured`              | Whether it appears on the home page    | `true` or `false`                                                                               |
| `icon`                  | Which pictogram is drawn               | Must be one of the names in `src/data/icon-keys.ts`. A typo here is caught by `npm run verify`. |
| `image`                 | The photo                              | Must point at a real file in `src/assets/photos/`                                               |
| `imageAlt`              | Describes the photo for blind visitors | Required. Describe what is in the picture.                                                      |
| `summary`               | The answer-first description           | Between 60 and 260 characters                                                                   |
| `bullets`               | What the service includes              | Between 3 and 6                                                                                 |
| `materials`, `finishes` | Shown as specification lists           | Optional                                                                                        |
| `relatedIndustries`     | Links to industry entries              | Must match an `id` in `src/data/industries.ts`                                                  |
| `faqs`                  | Questions shown on that page           | Up to 6. They are also sent to Google as FAQ structured data.                                   |

### Writing good service copy

The pattern used throughout is deliberate, and search engines and AI assistants
reward it:

1. **What it is**, in one sentence, with no preamble.
2. **Where it is used** — name real equipment and real industries.
3. **Why Adarsh** — the supply-plus-install point, restated concretely.

Avoid "we are committed to excellence" and anything like it. Procurement
engineers skim for specifics: temperatures, materials, finishes, equipment
names. Give them those.

---

## 3. Industries — `src/data/industries.ts`

The eight sectors, each with an `id`, a `name`, a `summary` and an `icon`. The
`id` is what service pages refer to in `relatedIndustries` — if you change an
`id`, change it in the service files too, or `npm run verify` will tell you.

The same file holds `insulationBenefits`, the four "why insulate" cards on the
home page.

---

## 4. Clients — `src/data/clients.ts`

The 22 named clients, each with a `name`, an optional `note` (a unit or
location) and a `sector`.

> **Before go-live:** confirm every plant on this list is happy to be named
> publicly. Some have contractual restrictions on being named by a contractor.
> Delete any line that has not been cleared — just remove the whole line,
> including its trailing comma.

The same file has an empty `testimonials` list, ready for real quotes when you
collect them. The site simply does not show a testimonials section while it is
empty, so there is nothing to tidy up until then.

No client logo appears anywhere on the site. Those are their trademarks, and
publishing them without written permission is a real legal risk. Text tiles
only.

---

## 5. Brands supplied — `src/data/brands.ts`

Rockwool/ROXUL, Saint-Gobain, Armacell and JSW, plus the material categories.

These are shown as **plain text tiles**, deliberately. Their logos are
registered trademarks and are not in this repository. If you obtain written
authorisation to use them, see the brand-logo item in `GO-LIVE-CHECKLIST.md`.

---

## 6. FAQs — `src/data/faqs.ts`

Questions and answers shown on `/faq`, with the first six also on the home
page. They are sent to Google as FAQ structured data, which is how they can
appear directly in search results.

Write answers that stand alone. Someone may read one sentence of it in a search
result or hear it read aloud by an assistant, with no other context.

---

## 7. Navigation — `src/data/nav.ts`

The header and footer links. Each has a `label`, an `href` (the web address)
and a `group` that controls which footer column it falls into.

Adding a link here does **not** create the page. The page must already exist in
`src/pages/`, which is developer work.

---

## 8. Projects — `src/content/projects/`

Four placeholder entries, each marked `isPlaceholder: true`. They render with a
visible "Sample layout" badge, and the projects page carries a banner saying
the gallery is awaiting real photographs — so nobody is misled.

When you have real project photographs:

1. Put the photo in `src/assets/photos/`.
2. Edit the project file: point `image` at it, write the real client, location,
   scope and year.
3. Change `isPlaceholder: true` to `isPlaceholder: false`.

The badge and the banner disappear on their own once no placeholder remains.

---

## 9. Photographs

Every photograph currently on the site is licensed stock, not Adarsh's own
work. Each one is credited in `src/assets/CREDITS.md`, and several are under
licences that **require** that credit to stay published. The footer links to
it. Don't remove that link while those photographs are in use.

To replace one with a real site photograph:

1. Save it into `src/assets/photos/` with a clear name, e.g. `tank-cladding.jpg`.
2. Point the relevant `image:` line at it.
3. Rewrite the `imageAlt:` line to describe the new photo honestly.
4. Delete the old file's entry from `scripts/image-manifest.json` so it is not
   re-downloaded.

Astro resizes, compresses and converts to modern formats automatically. Upload
the original full-size photo — do not shrink it first.

**Never** add a photograph you did not take and do not have permission to use.
That includes anything found through a web image search.

---

## What you should not edit without a developer

- Anything in `src/components/`, `src/layouts/`, `src/pages/` or `src/lib/`
- `src/styles/global.css` — the colours, fonts and spacing system
- `astro.config.mjs`, `eslint.config.js`, `package.json`
- `netlify.toml`, `vercel.json`, `public/_headers` — the security headers

---

## If something breaks

Nothing you do in `src/data/` or `src/content/` can break the live site,
provided you run `npm run verify` first and it passes. The build fails loudly
rather than publishing something broken.

If `npm run verify` fails and the message is not clear, undo your change, check
that it passes again, and reapply the change in smaller pieces.
