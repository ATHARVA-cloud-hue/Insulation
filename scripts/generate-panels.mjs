#!/usr/bin/env node
/**
 * Designed brand panels for services where no suitable openly-licensed
 * photograph exists.
 *
 * The alternative — shipping a vaguely-related stock photo, or a grey box —
 * is worse on both counts: one misleads, the other looks broken. A panel built
 * from the site's own palette, blueprint grid and pictogram reads as a
 * deliberate design choice, and swaps out for a real photograph the moment the
 * owner supplies one.
 *
 * Run with: node scripts/generate-panels.mjs
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { icons } from '../src/components/icons/paths.ts';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'src', 'assets', 'photos');

const NAVY = '#06387F';
const NAVY_DEEP = '#02101f';
const ORANGE = '#F85C00';

/** Services that need a generated panel instead of a photograph. */
const PANELS = [
  {
    id: 'acoustic-insulation',
    icon: 'acoustic-waves',
    label: 'Acoustic insulation',
    caption: 'Noise control for compressors, blowers and enclosures',
  },
];

const W = 1600;
const H = 900;

function panelSvg({ icon, label, caption }) {
  const grid = Array.from({ length: Math.ceil(W / 64) + 1 }, (_, i) => {
    const x = i * 64;
    return `<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="#fff" stroke-opacity="0.06" stroke-width="1"/>`;
  })
    .concat(
      Array.from({ length: Math.ceil(H / 64) + 1 }, (_, i) => {
        const y = i * 64;
        return `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="#fff" stroke-opacity="0.06" stroke-width="1"/>`;
      }),
    )
    .join('');

  // The pictogram, scaled up from its 24×24 grid into a large watermark.
  const scale = 26;
  const glyph = `<g transform="translate(${W - 24 * scale - 90},${(H - 24 * scale) / 2}) scale(${scale})"
      fill="none" stroke="#ffffff" stroke-opacity="0.16" stroke-width="1.1"
      stroke-linecap="round" stroke-linejoin="round">${icons[icon].body}</g>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${NAVY}"/>
      <stop offset="1" stop-color="${NAVY_DEEP}"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  ${grid}
  ${glyph}
  <rect x="96" y="${H - 300}" width="104" height="7" fill="${ORANGE}"/>
  <text x="96" y="${H - 220}" font-family="Arial, Helvetica, sans-serif" font-size="62" font-weight="bold" fill="#ffffff">${label}</text>
  <text x="96" y="${H - 162}" font-family="Arial, Helvetica, sans-serif" font-size="29" fill="#adc3e2">${caption}</text>
</svg>`;
}

await fs.mkdir(OUT, { recursive: true });

for (const panel of PANELS) {
  const file = path.join(OUT, `${panel.id}.jpg`);
  await sharp(Buffer.from(panelSvg(panel)))
    .jpeg({ quality: 88, progressive: true, mozjpeg: true })
    .toFile(file);
  const { size } = await fs.stat(file);
  console.log(`wrote src/assets/photos/${panel.id}.jpg  ${W}x${H}  ${Math.round(size / 1024)} KB`);
}
