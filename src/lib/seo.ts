import { company, PRIMARY_ADDRESS, yearsInBusiness } from '../data/company';
import { normalisePath } from './paths';

/**
 * Page metadata helpers.
 *
 * Titles follow "Specific thing | Adarsh Insulation Company" and are kept
 * under ~60 characters so they are not truncated in search results. The home
 * page is the one exception: it leads with the brand plus the single clearest
 * description of what the business does and where.
 */

export const SITE_NAME = company.legalName;

/** Fallback description, used when a page supplies none. */
export const DEFAULT_DESCRIPTION =
  `${company.legalName} supplies and installs industrial insulation in ${PRIMARY_ADDRESS.locality}, ` +
  `${PRIMARY_ADDRESS.region}. Thermal, acoustic, waterproofing, fabrication, painting and roofing — ` +
  `one accountable partner since ${company.founder.year}.`;

export interface PageSeo {
  title: string;
  description: string;
  /** Absolute canonical URL. */
  canonical: string;
  /** Absolute OG image URL. */
  image: string;
  imageAlt: string;
  /** `noindex` for utility pages such as the thank-you page. */
  noindex?: boolean;
  type?: 'website' | 'article';
}

export interface BuildSeoInput {
  title: string;
  description?: string;
  /** Pass `true` on the home page to use the title verbatim. */
  rawTitle?: boolean;
  image?: string;
  imageAlt?: string;
  noindex?: boolean;
  type?: 'website' | 'article';
}

const DEFAULT_OG_IMAGE = '/og/og-default.png';
const DEFAULT_OG_ALT = `${company.legalName} — insulation supply and installation, ${PRIMARY_ADDRESS.locality}`;

/**
 * Builds the full metadata set for a page.
 *
 * @param input   Page-specific values.
 * @param url     `Astro.url` — used to derive the canonical URL.
 * @param site    `Astro.site` — the configured production origin.
 */
export function buildSeo(input: BuildSeoInput, url: URL, site: URL | undefined): PageSeo {
  const origin = site ?? new URL(url.origin);

  // Canonical URLs never carry a query string, a hash, a trailing slash or the
  // `.html` extension the static build writes to disk — they must match the
  // extensionless URLs listed in sitemap.xml exactly.
  const canonical = new URL(normalisePath(url.pathname), origin).href;

  return {
    title: input.rawTitle ? input.title : `${input.title} | ${SITE_NAME}`,
    description: input.description ?? DEFAULT_DESCRIPTION,
    canonical,
    image: new URL(input.image ?? DEFAULT_OG_IMAGE, origin).href,
    imageAlt: input.imageAlt ?? DEFAULT_OG_ALT,
    noindex: input.noindex ?? false,
    type: input.type ?? 'website',
  };
}

/**
 * A single sentence stating who, what and where, reused in meta descriptions
 * and in llms.txt. Answer engines quote this kind of sentence directly.
 */
export function entitySentence(): string {
  return (
    `${company.legalName} (${company.tagline}) is an industrial insulation supplier and ` +
    `contractor based in ${PRIMARY_ADDRESS.locality}, ${PRIMARY_ADDRESS.region}, India, ` +
    `founded in ${company.founder.year} and operating for ${yearsInBusiness()} years across ` +
    `more than 100 industries.`
  );
}
