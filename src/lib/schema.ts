/**
 * JSON-LD builders.
 *
 * Everything here is derived from `src/data`, so the structured data can never
 * drift from what is printed on the page — a mismatch between the two is one of
 * the fastest ways to lose rich results.
 *
 * Shapes used: LocalBusiness, Service, BreadcrumbList, FAQPage, WebSite.
 */
import {
  ADDRESSES,
  OPENING_HOURS,
  PHONES,
  PRIMARY_ADDRESS,
  company,
  formatAddressOneLine,
  type PostalAddress,
} from '../data/company';
import { industries } from '../data/industries';

/** A JSON-LD value: safe, recursive, and never `any`. */
export type JsonLdValue =
  string | number | boolean | null | JsonLdValue[] | { [key: string]: JsonLdValue };
export type JsonLd = Record<string, JsonLdValue>;

/** Stable @id for the business node, so other nodes can reference it. */
export function businessId(site: URL): string {
  return new URL('/#business', site).href;
}

function postalAddress(address: PostalAddress): JsonLd {
  return {
    '@type': 'PostalAddress',
    streetAddress: address.lines.join(', '),
    addressLocality: address.locality,
    addressRegion: address.region,
    postalCode: address.postalCode,
    addressCountry: address.countryCode,
  };
}

/**
 * The LocalBusiness node. Emitted once, on the home page, and referenced by
 * `@id` everywhere else rather than repeated — repeating it invites conflicting
 * duplicates.
 */
export function localBusinessSchema(site: URL): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'GeneralContractor'],
    '@id': businessId(site),
    name: company.legalName,
    alternateName: company.shortName,
    description: company.positioning,
    url: site.href,
    logo: new URL('/og/logo.png', site).href,
    image: new URL('/og/og-default.png', site).href,
    foundingDate: String(company.founder.year),
    founder: {
      '@type': 'Person',
      name: company.founder.name,
    },
    email: company.email,
    telephone: PHONES[0].e164,
    // Both numbers are reachable; list the second as an alternate contact point.
    contactPoint: PHONES.map((phone) => ({
      '@type': 'ContactPoint',
      telephone: phone.e164,
      contactType: 'sales',
      name: phone.label,
      areaServed: 'IN',
      availableLanguage: ['en', 'hi', 'gu'],
    })),
    address: postalAddress(PRIMARY_ADDRESS),
    // The second office is modelled as an additional location of the same business.
    location: ADDRESSES.map((address) => ({
      '@type': 'Place',
      name: address.label,
      address: postalAddress(address),
    })),
    areaServed: company.serviceArea.places.map((place) => ({
      '@type': 'AdministrativeArea',
      name: place,
    })),
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [...OPENING_HOURS.days],
        opens: OPENING_HOURS.opens,
        closes: OPENING_HOURS.closes,
      },
    ],
    // Quoted per job; stating a band is more honest than inventing figures.
    priceRange: 'Quotation on request',
    currenciesAccepted: 'INR',
    identifier: {
      '@type': 'PropertyValue',
      name: 'GSTIN',
      value: company.gstin,
    },
    vatID: company.gstin,
    knowsAbout: industries.map((industry) => `${industry.name} industry insulation`),
    slogan: company.tagline,
  };
}

/** A Service node for an individual service page. */
export function serviceSchema(input: {
  site: URL;
  name: string;
  description: string;
  url: string;
  serviceType: string;
  image?: string;
}): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': new URL('#service', input.url).href,
    name: input.name,
    description: input.description,
    url: input.url,
    serviceType: input.serviceType,
    ...(input.image ? { image: input.image } : {}),
    provider: { '@id': businessId(input.site) },
    areaServed: company.serviceArea.places.map((place) => ({
      '@type': 'AdministrativeArea',
      name: place,
    })),
    audience: {
      '@type': 'BusinessAudience',
      name: 'Industrial plants, process-equipment manufacturers and EPC contractors',
    },
  };
}

export interface Crumb {
  name: string;
  /** Path such as `/services`. */
  href: string;
}

export function breadcrumbSchema(crumbs: readonly Crumb[], site: URL): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: new URL(crumb.href, site).href,
    })),
  };
}

export function faqSchema(
  faqs: readonly { question: string; answer: string }[],
  pageUrl: string,
): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': new URL('#faq', pageUrl).href,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function websiteSchema(site: URL): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': new URL('/#website', site).href,
    url: site.href,
    name: company.legalName,
    description: company.positioning,
    publisher: { '@id': businessId(site) },
    inLanguage: 'en-IN',
  };
}

/** Plain-text address, handy for `llms.txt` and the footer. */
export const primaryAddressLine = formatAddressOneLine(PRIMARY_ADDRESS);
