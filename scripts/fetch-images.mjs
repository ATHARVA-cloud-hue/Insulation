#!/usr/bin/env node
/**
 * Re-runnable photo pipeline.
 *
 *   node scripts/fetch-images.mjs            # fetch anything missing
 *   node scripts/fetch-images.mjs --force    # re-fetch and re-process everything
 *   node scripts/fetch-images.mjs --verify   # only re-check licences, download nothing
 *
 * What it does:
 *   1. Reads the hand-curated list in scripts/image-manifest.json.
 *   2. For every Wikimedia Commons image, re-reads the author and licence LIVE
 *      from the Commons API and fails if they disagree with the manifest.
 *      Attribution drift on a CC BY / CC BY-SA image is a licence breach, so
 *      this is a hard error, not a warning.
 *   3. Downloads politely — one at a time, with backoff on HTTP 429.
 *   4. Crops, resizes and re-encodes with sharp into src/assets/photos/.
 *   5. Regenerates src/assets/CREDITS.md from the verified metadata.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const UA = 'AdarshInsulationSiteBuilder/1.0 (static website asset pipeline; polite, rate-limited)';

const FORCE = process.argv.includes('--force');
const VERIFY_ONLY = process.argv.includes('--verify');

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const stripHtml = (value) =>
  String(value ?? '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/**
 * Normalises licence strings for comparison, so "CC0 1.0" and "CC0" match, and
 * "CC BY-SA 4.0" and "CC BY-SA 4.0" match, while "CC BY" and "CC BY-SA" do not.
 * Standalone version numbers are dropped; the "0" in "CC0" is not standalone
 * and so survives.
 */
const normaliseLicence = (value) =>
  String(value ?? '')
    .toLowerCase()
    .replace(/public domain|pd-\w+/g, 'publicdomain')
    .replace(/\b\d+(\.\d+)?\b/g, ' ')
    .replace(/[^a-z0-9]/g, '');

async function fetchWithRetry(url, { attempts = 7, accept = '*/*' } = {}) {
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      const response = await fetch(url, { headers: { 'User-Agent': UA, Accept: accept } });
      // Wikimedia throttles bursts hard. Back off generously rather than
      // hammering it — a slow successful run beats a fast failed one.
      if (response.status === 429 || response.status >= 500) {
        const retryAfter = Number(response.headers.get('retry-after')) || 0;
        await sleep(Math.max(retryAfter * 1000, 6000 * attempt));
        lastError = new Error(`HTTP ${response.status}`);
        continue;
      }
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response;
    } catch (error) {
      lastError = error;
      if (attempt < attempts) await sleep(2000 * attempt);
    }
  }
  throw lastError ?? new Error('request failed');
}

/** Pulls the authoritative author + licence for a Commons file. */
async function commonsMetadata(sourcePage) {
  const match = sourcePage.match(/\/wiki\/(File:[^?#]+)/);
  if (!match) return null;
  const title = decodeURIComponent(match[1]);
  const api =
    'https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo' +
    `&iiprop=extmetadata|url|size&titles=${encodeURIComponent(title)}`;
  const response = await fetchWithRetry(api, { accept: 'application/json' });
  const json = await response.json();
  const page = Object.values(json.query?.pages ?? {})[0];
  const info = page?.imageinfo?.[0];
  if (!info) return null;
  const meta = info.extmetadata ?? {};
  return {
    artist: stripHtml(meta.Artist?.value),
    license: stripHtml(meta.LicenseShortName?.value),
    licenseUrl: stripHtml(meta.LicenseUrl?.value),
    width: info.width,
    height: info.height,
  };
}

async function main() {
  const manifestPath = path.join(ROOT, 'scripts', 'image-manifest.json');
  const manifest = JSON.parse(await fs.readFile(manifestPath, 'utf8'));
  const outDir = path.join(ROOT, manifest.outputDir);
  await fs.mkdir(outDir, { recursive: true });

  const verified = [];
  const problems = [];

  for (const image of manifest.images) {
    const outFile = path.join(outDir, `${image.id}.jpg`);
    const needsDownload = FORCE || !existsSync(outFile);

    // --- 1. Verify attribution against the source of truth -----------------
    let live = null;
    if (image.sourcePage.includes('commons.wikimedia.org')) {
      try {
        live = await commonsMetadata(image.sourcePage);
      } catch (error) {
        problems.push(`${image.id}: could not reach Commons to verify licence (${error.message})`);
      }
      if (live) {
        const liveLicence = normaliseLicence(live.license);
        const ourLicence = normaliseLicence(image.license);
        if (liveLicence && ourLicence && liveLicence !== ourLicence) {
          problems.push(
            `${image.id}: licence mismatch — manifest says "${image.license}", Commons says "${live.license}"`,
          );
        }
        if (/noncommercial|noderiv/i.test(live.license)) {
          problems.push(
            `${image.id}: licence "${live.license}" is NOT usable on a commercial site`,
          );
        }
        const artist = live.artist.toLowerCase();
        const claimed = image.creator.toLowerCase().split(/[(,]/)[0].trim();
        if (claimed && artist && !artist.includes(claimed.split(' ')[0])) {
          problems.push(
            `${image.id}: author mismatch — manifest says "${image.creator}", Commons says "${live.artist}"`,
          );
        }
      }
    }

    verified.push({ ...image, live });

    if (VERIFY_ONLY) {
      console.log(`verified  ${image.id.padEnd(20)} ${live?.license ?? image.license}`);
      await sleep(400);
      continue;
    }

    if (!needsDownload) {
      console.log(`cached    ${image.id}`);
      continue;
    }

    // --- 2. Download --------------------------------------------------------
    const response = await fetchWithRetry(image.sourceUrl, { accept: 'image/*' });
    const buffer = Buffer.from(await response.arrayBuffer());

    // --- 3. Crop, resize, re-encode ----------------------------------------
    let pipeline = sharp(buffer).rotate();
    if (image.crop) {
      pipeline = pipeline.extract({
        left: image.crop.left,
        top: image.crop.top,
        width: image.crop.width,
        height: image.crop.height,
      });
    }
    const [aw, ah] = image.aspect ?? [16, 9];
    const targetWidth = image.maxWidth;
    const targetHeight = Math.round((targetWidth * ah) / aw);
    await pipeline
      .resize(targetWidth, targetHeight, {
        fit: 'cover',
        position: image.cropPosition ?? 'attention',
      })
      .jpeg({ quality: 82, progressive: true, mozjpeg: true, chromaSubsampling: '4:4:4' })
      .toFile(outFile);

    const { size } = await fs.stat(outFile);
    console.log(
      `fetched   ${image.id.padEnd(20)} ${targetWidth}x${targetHeight}  ${Math.round(size / 1024)} KB`,
    );
    await sleep(1800);
  }

  // --- 4. Credits -----------------------------------------------------------
  if (!VERIFY_ONLY) {
    await fs.writeFile(path.join(ROOT, manifest.creditsFile), renderCredits(verified), 'utf8');
    console.log(`\nwrote ${manifest.creditsFile}`);
  }

  if (problems.length > 0) {
    console.error('\nLICENCE PROBLEMS — fix before shipping:');
    for (const problem of problems) console.error(`  - ${problem}`);
    process.exitCode = 1;
  } else {
    console.log('\nAll licences verified against source.');
  }
}

function renderCredits(images) {
  const rows = images
    .map((image) => {
      const licence = image.live?.license ?? image.license;
      const licenceUrl = image.live?.licenseUrl || image.licenseUrl;
      const author = image.live?.artist || image.creator;
      return [
        `### \`${image.id}.jpg\``,
        '',
        `- **Used for:** ${image.usedFor}`,
        `- **Title:** ${image.title}`,
        `- **Author:** ${author}`,
        `- **Licence:** [${licence}](${licenceUrl})`,
        `- **Source:** <${image.sourcePage}>`,
        image.crop ? `- **Modified:** cropped. ${image.cropReason ?? ''}`.trim() : null,
        image.crop ? '' : `- **Modified:** resized and re-encoded for web delivery.`,
        '',
      ]
        .filter((line) => line !== null)
        .join('\n');
    })
    .join('\n');

  return `# Image credits

Every photograph in \`src/assets/photos/\` is listed below with its author,
licence and source. This file is **generated** by \`npm run images:fetch\` —
edit \`scripts/image-manifest.json\`, not this file.

> **These are stand-in photographs.** They are correctly licensed and safe to
> publish, but they are not pictures of Adarsh Insulation's own work. Replacing
> them with real site photography is the single biggest visual improvement
> available to this site. See \`GO-LIVE-CHECKLIST.md\`.

## Licence compliance

- Only CC0, Public Domain, CC BY and CC BY-SA images are used. NonCommercial
  (NC) and NoDerivatives (ND) licences are rejected by the pipeline.
- No identifiable faces, no watermarks, no third-party logos or branding.
- \`npm run images:fetch -- --verify\` re-checks every author and licence against
  the Wikimedia Commons API and exits non-zero if anything has drifted.
- CC BY and CC BY-SA images require attribution. This file is that attribution,
  and it is published with the site. A short credit line also appears in the
  site footer linking here.

## Attribution

${rows}
## Originally created artwork

These files are not third-party photographs and need no attribution. They are
produced by \`node scripts/generate-brand-assets.mjs\` and
\`node scripts/generate-panels.mjs\` from the company's own logo and this site's
own design tokens:

- \`src/assets/brand/logo-aic.png\` — Adarsh Insulation Company's own logo,
  extracted from the company profile document supplied by the owner.
- \`src/assets/photos/acoustic-insulation.jpg\` — a branded illustrative panel,
  drawn from the site's own icon set. Used because no adequately licensed
  photograph of acoustic insulation work was available.
- \`public/favicon.svg\`, \`public/icons/*\`, \`public/og/*\` — favicons, app icons
  and the OpenGraph card.

---

_Generated by \`scripts/fetch-images.mjs\`. Last run: build time._
`;
}

await main();
