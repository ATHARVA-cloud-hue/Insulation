// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

/**
 * Adarsh Insulation Company — static marketing + lead-gen site.
 *
 * `site` is the canonical production origin. It feeds canonical tags, OpenGraph
 * URLs, JSON-LD `@id` values and sitemap.xml, so it MUST be updated to the real
 * domain before go-live (see GO-LIVE-CHECKLIST.md).
 */
const SITE = process.env.SITE_URL ?? 'https://www.adarshinsulation.com';

export default defineConfig({
  site: SITE,
  output: 'static',

  // `never` + `file` keeps one canonical URL per page (/about, not /about/),
  // which every target host (Netlify, Vercel, Cloudflare Pages) serves directly.
  trailingSlash: 'never',

  integrations: [
    sitemap({
      filter: (page) => !page.includes('/thank-you'),
    }),
  ],

  // Keep every script in its own file so the Content-Security-Policy shipped in
  // netlify.toml / vercel.json / public/_headers can be `script-src 'self'`
  // with no `unsafe-inline` and no per-build hash list to maintain.
  build: { format: 'file', inlineStylesheets: 'never' },

  vite: {
    plugins: [tailwindcss()],
    build: { assetsInlineLimit: 0 },
  },

  // Zero client-side router JS; prefetch only on deliberate hover/tap intent.
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
});
