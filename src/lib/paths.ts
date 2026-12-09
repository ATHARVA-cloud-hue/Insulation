/**
 * URL path normalisation.
 *
 * The site builds with `build.format: 'file'`, so a page's `Astro.url.pathname`
 * during the build is the *output file* path — `/about.html`, `/index.html`,
 * `/services/water-proofing.html` — not the URL the page is actually served at.
 * Hosts serve those files at the extensionless path, and `@astrojs/sitemap`
 * lists the extensionless path, so anything derived from `Astro.url` has to be
 * normalised back before it is used as a canonical URL or compared with a link
 * `href`. Without this, canonicals contradict the sitemap and `aria-current`
 * never matches.
 */

/**
 * Returns the public, extensionless, slash-free path for a pathname or href.
 *
 * `/index.html` and `/` both become `/`; `/about.html`, `/about/` and `/about`
 * all become `/about`. Query strings and hashes are not expected here and are
 * left untouched — pass `url.pathname`, not `url.href`.
 */
export function normalisePath(value: string): string {
  let path = value.split('?')[0]?.split('#')[0] ?? '';
  path = path.replace(/\.html$/i, '');
  path = path.replace(/(^|\/)index$/i, '$1');
  path = path.replace(/\/+$/, '');
  return path === '' ? '/' : path;
}
