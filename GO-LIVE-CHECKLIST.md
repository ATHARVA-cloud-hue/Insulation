# Go-live checklist

Everything on this list needs something only Adarsh Insulation can supply — a
decision, an account, a photograph or a permission. The site builds, deploys
and works without them; it just isn't finished until they're done.

Ordered by what blocks launch first.

---

## Blocking — the site should not go live without these

### 1. Confirm which office address is current

> **`TODO(owner): confirm whether Vasna or Gotri is the current address.`**

The company profile lists two:

- **Vasna** — Ground Floor 7, Shree Radheshyam Elegance, Near Mother School,
  Vasna, Vadodara 390021 — _currently used as the primary address_
- **Gotri** — Prasit Residency, Gotri, Vadodara 390021 — _currently listed as
  additional_

This is the single most consequential unconfirmed fact on the site. It goes
into the footer, the contact page, the Google Maps links and the business
structured data that Google uses to build the local listing. Getting it wrong
sends customers to the wrong building and teaches Google the wrong address,
which is slow to correct.

**To change:** in `src/data/company.ts`, move `isPrimary: true` from one entry
in `ADDRESSES` to the other. Everything else follows.

---

### 2. Point the site at the real domain

The site is currently built for `https://www.adarshinsulation.com`, which is a
placeholder. That URL is written into every canonical tag, every OpenGraph URL,
the JSON-LD business identity and `sitemap.xml`.

**To change:** set `SITE_URL` in the hosting dashboard. No code change needed.

Also update the `Sitemap:` line at the bottom of `public/robots.txt`, which is
a static file and does not read the environment variable.

---

### 3. Connect the quote form

The form is complete and validated but has nowhere to send enquiries yet. Until
it does, it shows a visible notice telling visitors to call instead — it does
not pretend to submit.

1. Create a free account at <https://web3forms.com> using
   **adarshinsulationco@gmail.com** — that is where enquiries will arrive.
2. Copy the access key.
3. Set these in the hosting dashboard:
   - `PUBLIC_FORM_ENDPOINT` = `https://api.web3forms.com/submit`
   - `PUBLIC_FORM_KEY` = the access key
4. Redeploy, submit a real test enquiry, and confirm it arrives in the inbox.
5. Check the spam folder — add the sender to contacts so enquiries aren't
   missed.

> **`TODO(owner): obtain the Web3Forms access key.`**
> Never commit it to the repository. `.env` is git-ignored; `.env.example`
> shows the shape without the value.

---

### 4. Approve the client list for public display

> **`TODO(owner): confirm client list is approved for public display.`**

22 named plants are listed on `/clients`, taken from the company's own profile
document. Some industrial clients restrict a contractor from naming them
publicly, and a few have that in their purchase terms.

Go through the list in `src/data/clients.ts` and delete any line that has not
been cleared. Removing a line is safe and needs no other change.

No client logo appears anywhere on the site — text only — which is deliberate
and should stay that way without written permission.

---

## Important — do these in the first weeks

### 5. Replace the stock photographs with real Adarsh site photography

Every photograph on the site is licensed stock. It is legal and credited, but
it is not Adarsh's work, and photographs of your own completed jobs are the
single biggest improvement available to this site. Procurement engineers can
tell the difference immediately.

Each file below needs a real replacement. Full attribution details are in
[`src/assets/CREDITS.md`](src/assets/CREDITS.md).

| File                      | Where it appears                                              | What to photograph instead                                            |
| ------------------------- | ------------------------------------------------------------- | --------------------------------------------------------------------- |
| `hero-vessels.jpg`        | **Home page hero** — the first thing anyone sees              | Your crew working on a real plant: cladding on vessels or a pipe rack |
| `thermal-insulation.jpg`  | Thermal Insulation service page                               | Finished hot or cold insulation with aluminium cladding               |
| `acoustic-insulation.jpg` | Acoustic Insulation service page _(drawn panel, not a photo)_ | A completed acoustic enclosure or lagged pipework                     |
| `deck-insulation.jpg`     | Over-deck & Under-deck service page                           | A completed roof deck insulation job                                  |
| `waterproofing.jpg`       | Water Proofing service page                                   | A finished waterproofed roof or terrace                               |
| `pipe-coating.jpg`        | Pipe Coating service page                                     | Coated pipe spools, ideally in your own yard                          |
| `fabrication.jpg`         | Fabrication & Erection service page                           | Your fabrication shop or an erection in progress                      |
| `sandblasting.jpg`        | Painting & Sand Blasting service page                         | Blasting or painting work, with the crew in PPE                       |
| `scaffolding.jpg`         | Scaffolding service page                                      | Your own scaffolding on a live site                                   |
| `turbo-ventilator.jpg`    | Roofing & Turbo Ventilators service page                      | Turbo ventilators you have installed                                  |
| `chimney.jpg`             | Boiler Chimney service page                                   | A chimney you have repaired or painted                                |
| `maintenance.jpg`         | Maintenance & Shutdown service page                           | Shutdown work in progress                                             |
| `mineral-wool.jpg`        | Home page, "why insulate"                                     | Material in your own stores                                           |
| `storage-tank.jpg`        | Industries page, project card                                 | A tank you have insulated and clad                                    |
| `cryo-tanks.jpg`          | Project card                                                  | Cold or cryogenic work you have done                                  |
| `cold-insulation.jpg`     | Project card, about page                                      | Chilled-water or cold line insulation                                 |

Instructions for swapping them are in [`EDITING.md`](EDITING.md) § 9. Send the
original full-size photos — the site resizes and compresses automatically.

**While the stock photographs are in use, the footer credit link must stay.**
Several are CC BY or CC BY-SA, which legally require attribution.

---

### 6. Replace the placeholder projects

`/projects` currently shows four sample entries. They are clearly badged
"Sample layout" and the page carries a banner saying so, so nobody is misled —
but it is an obvious gap for a 30-year-old contractor.

Four or five real jobs is enough. For each, you need: the client (or "a
pharmaceutical manufacturer in Nandesari" if the name can't be used), the
location, what was done, roughly when, and a photograph.

See [`EDITING.md`](EDITING.md) § 8. The badges and the banner disappear by
themselves once no placeholder entries remain.

---

### 7. Supply authorised brand logos

> **`TODO(owner): supply authorized brand logos.`**

The "Brands we supply" strip shows Rockwool/ROXUL, Saint-Gobain, Armacell and
JSW as plain text tiles. Their logos are registered trademarks and were
deliberately not downloaded or linked — using them without authorisation is a
real risk, and a manufacturer can demand removal.

If you are an authorised dealer or distributor, your contact at each company
can usually supply a brand asset pack and written permission to use it. Only
then should logos be added, and only in the form the pack specifies.

A logo you have permission for is strong proof. One you don't is a liability.

---

### 8. Set up the Google Business Profile

The site publishes complete structured data — name, both addresses, both
phones, email, hours, service area, GST number — but Google will not build a
local listing from that alone.

1. Claim or create the profile at <https://business.google.com>.
2. Make the name, address, phone and hours **exactly** match the site. Google
   cross-checks, and small differences weaken local ranking.
3. Add the website URL.
4. Add the map coordinates for the confirmed address.

Once you have the coordinates, send them over — they can be added to the
business structured data, which helps Google place the business precisely.

---

## Worth doing once the site is live

### 9. Collect testimonials

`src/data/clients.ts` has an empty `testimonials` list ready. The site simply
omits the section while it is empty.

Two or three real quotes from maintenance or project engineers, with the
person's name, role and company, are worth more than any amount of copy. Ask
after a job goes well — that is when people say yes.

### 10. Confirm the claims on the site

Two numbers are presented as fact, taken from the company profile:

- **"100+ industries served"**
- **"30+ years"** — calculated automatically from 1995, so it never goes stale

If either overstates things, change it in `src/data/company.ts`. A B2B site
should not carry a number its own team would hesitate to defend in a meeting.

### 11. Check what arrives, and from where

After a few weeks, review: are enquiries coming in? From Vadodara, or from
outside the service area? Are they for services you want more of?

If enquiries are mostly for one service, that service deserves a longer page
and more depth. If they're from outside Gujarat, the service-area wording in
`src/data/company.ts` needs tightening.

---

## Technical verification before each deploy

Run from the project folder:

```bash
npm run verify
```

That runs `astro check`, ESLint at zero warnings, a Prettier check and a full
build. If it is clean, the deploy is safe.

Then, after the first deploy to the real domain:

- [ ] Visit `/sitemap-index.xml` and confirm the URLs use the real domain
- [ ] Visit `/robots.txt` and confirm the `Sitemap:` line matches
- [ ] Submit a test enquiry and confirm it arrives
- [ ] Test on a real phone: the Call button dials, WhatsApp opens the chat
- [ ] Run the live URL through <https://search.google.com/test/rich-results> —
      `LocalBusiness`, `Service` and `FAQPage` should all be detected
- [ ] Run the live URL through <https://pagespeed.web.dev>
- [ ] Open the browser console on the live site and confirm there are no
      Content-Security-Policy violations — that is the usual sign that a
      third-party script was added without updating the policy
- [ ] Submit the sitemap in Google Search Console
