#!/usr/bin/env node
/**
 * Generates the static brand assets that live in `public/`:
 *
 *   favicon.svg                  scalable mark
 *   icons/apple-touch-icon.png   180×180
 *   icons/icon-192.png / 512.png PWA / Android
 *   og/og-default.png            1200×630 social card
 *   og/logo.png                  square logo for JSON-LD `logo`
 *   site.webmanifest
 *
 * Run with: node scripts/generate-brand-assets.mjs
 *
 * The mark is a pipe cross-section — bore, insulation, cladding — in the
 * company's own navy and safety orange, both sampled from the real logo.
 * Nothing here depends on a webfont being installed: the only lettering comes
 * from the company's actual logo artwork, pasted in as an image.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC = path.join(ROOT, 'public');

const NAVY = '#06387F';
const NAVY_DEEP = '#031a3b';
const ORANGE = '#F85C00';
const WHITE = '#ffffff';

/** The pipe-section mark, drawn to any size. */
function markSvg(size, { background = NAVY, rounded = true } = {}) {
  const r = rounded ? size * 0.22 : 0;
  const c = size / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" rx="${r}" fill="${background}"/>
  <g fill="none" stroke-linecap="round">
    <circle cx="${c}" cy="${c}" r="${size * 0.3}" stroke="${WHITE}" stroke-width="${size * 0.075}"/>
    <circle cx="${c}" cy="${c}" r="${size * 0.185}" stroke="${ORANGE}" stroke-width="${size * 0.075}"/>
    <circle cx="${c}" cy="${c}" r="${size * 0.062}" fill="${WHITE}" stroke="none"/>
  </g>
</svg>`;
}

/** 1200×630 social card: brand field, blueprint grid, hazard rule, logo. */
async function ogCard(logoBuffer) {
  const W = 1200;
  const H = 630;

  const grid = Array.from({ length: 30 }, (_, i) => {
    const x = i * 64;
    const y = i * 64;
    return `<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="#ffffff" stroke-opacity="0.07" stroke-width="1"/>
            <line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="#ffffff" stroke-opacity="0.07" stroke-width="1"/>`;
  }).join('');

  const background = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${NAVY}"/>
      <stop offset="1" stop-color="${NAVY_DEEP}"/>
    </linearGradient>
    <pattern id="hazard" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
      <rect width="20" height="40" fill="${ORANGE}"/>
      <rect x="20" width="20" height="40" fill="${NAVY_DEEP}"/>
    </pattern>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  ${grid}
  <rect x="0" y="0" width="${W}" height="14" fill="url(#hazard)"/>
  <circle cx="1040" cy="300" r="190" fill="none" stroke="#ffffff" stroke-opacity="0.09" stroke-width="26"/>
  <circle cx="1040" cy="300" r="118" fill="none" stroke="${ORANGE}" stroke-opacity="0.22" stroke-width="26"/>
  <rect x="80" y="420" width="110" height="7" fill="${ORANGE}"/>
  <text x="80" y="492" font-family="Arial, Helvetica, sans-serif" font-size="46" font-weight="bold" fill="${WHITE}">Insulation supplied and installed</text>
  <text x="80" y="548" font-family="Arial, Helvetica, sans-serif" font-size="46" font-weight="bold" fill="${WHITE}">by one accountable partner</text>
  <text x="80" y="596" font-family="Arial, Helvetica, sans-serif" font-size="25" fill="#adc3e2">Vadodara, Gujarat &#183; Engineers &amp; Contractors since 1995 &#183; 100+ industries served</text>
</svg>`;

  // The company name comes from its own logo artwork, on a white plate so the
  // navy lettering stays legible against the dark card.
  const logo = await sharp(logoBuffer).resize({ width: 620 }).png().toBuffer();
  const logoMeta = await sharp(logo).metadata();
  const plateW = 620 + 56;
  const plateH = (logoMeta.height ?? 160) + 56;
  const plate = await sharp({
    create: {
      width: plateW,
      height: plateH,
      channels: 4,
      background: { r: 255, g: 255, b: 255, alpha: 1 },
    },
  })
    .composite([{ input: logo, left: 28, top: 28 }])
    .png()
    .toBuffer();

  return sharp(Buffer.from(background))
    .composite([{ input: plate, left: 80, top: 150 }])
    .png()
    .toBuffer();
}

async function main() {
  await fs.mkdir(path.join(PUBLIC, 'icons'), { recursive: true });
  await fs.mkdir(path.join(PUBLIC, 'og'), { recursive: true });

  // --- favicon ------------------------------------------------------------
  await fs.writeFile(path.join(PUBLIC, 'favicon.svg'), markSvg(64), 'utf8');

  // --- raster icons -------------------------------------------------------
  for (const [name, size] of [
    ['icons/apple-touch-icon.png', 180],
    ['icons/icon-192.png', 192],
    ['icons/icon-512.png', 512],
  ]) {
    await sharp(Buffer.from(markSvg(size)))
      .png()
      .toFile(path.join(PUBLIC, name));
    console.log(`wrote public/${name}`);
  }

  // --- logo for structured data -------------------------------------------
  const logoPath = path.join(ROOT, 'src', 'assets', 'brand', 'logo-aic.png');
  const logoBuffer = await fs.readFile(logoPath);
  await sharp(logoBuffer)
    .resize({ width: 512, withoutEnlargement: true })
    .flatten({ background: '#ffffff' })
    .png()
    .toFile(path.join(PUBLIC, 'og', 'logo.png'));
  console.log('wrote public/og/logo.png');

  // --- social card --------------------------------------------------------
  await fs.writeFile(path.join(PUBLIC, 'og', 'og-default.png'), await ogCard(logoBuffer));
  console.log('wrote public/og/og-default.png');

  // --- manifest -----------------------------------------------------------
  const manifest = {
    name: 'Adarsh Insulation Company',
    short_name: 'Adarsh Insulation',
    description:
      'Industrial insulation supply and installation in Vadodara, Gujarat. Thermal, acoustic, waterproofing, fabrication, painting and roofing since 1995.',
    start_url: '/',
    display: 'browser',
    background_color: '#ffffff',
    theme_color: '#06387f',
    lang: 'en-IN',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    ],
  };
  await fs.writeFile(
    path.join(PUBLIC, 'site.webmanifest'),
    `${JSON.stringify(manifest, null, 2)}\n`,
    'utf8',
  );
  console.log('wrote public/site.webmanifest');
}

await main();
