/**
 * ============================================================================
 * COMPANY FACTS — SINGLE SOURCE OF TRUTH
 * ============================================================================
 * Every phone number, address, hour and headline statistic used anywhere on the
 * site comes from this file. Change it here once and it updates every page,
 * the footer, the JSON-LD structured data, llms.txt and the sitemap metadata.
 *
 * See EDITING.md for a plain-English guide.
 * ============================================================================
 */

export interface PhoneNumber {
  /** Human-readable form shown on the page. */
  readonly display: string;
  /** E.164 form for `tel:` links and structured data. */
  readonly e164: string;
  /** Who answers this line. */
  readonly label: string;
}

export interface PostalAddress {
  readonly id: string;
  readonly label: string;
  /** Street-level lines, rendered in order. */
  readonly lines: readonly string[];
  readonly locality: string;
  readonly region: string;
  readonly postalCode: string;
  readonly country: string;
  readonly countryCode: string;
  /** True for the address used in LocalBusiness schema and the primary CTA. */
  readonly isPrimary: boolean;
  /** Google Maps search URL — a link, never an auto-loading embed. */
  readonly mapsUrl: string;
}

export interface OpeningHours {
  readonly days: readonly string[];
  /** 24-hour `HH:MM`, for schema.org openingHoursSpecification. */
  readonly opens: string;
  readonly closes: string;
  readonly display: string;
}

/** The year the company was founded. Drives every "years in business" figure. */
export const FOUNDED_YEAR = 1995 as const;

/**
 * Years in business, computed at build time so the number never goes stale.
 * A rebuild each January is all that is needed to stay accurate.
 */
export function yearsInBusiness(now: Date = new Date()): number {
  return now.getFullYear() - FOUNDED_YEAR;
}

/** Rounded down to the nearest decade, e.g. 30 — used for "30+ years" copy. */
export function yearsInBusinessRounded(now: Date = new Date()): number {
  return Math.floor(yearsInBusiness(now) / 10) * 10;
}

export const PHONES: readonly PhoneNumber[] = [
  { display: '+91 96621 58810', e164: '+919662158810', label: 'Prashant Shetty' },
  { display: '+91 98252 18564', e164: '+919825218564', label: 'Office' },
] as const;

export const PRIMARY_PHONE = PHONES[0];

export const ADDRESSES: readonly PostalAddress[] = [
  {
    id: 'vasna',
    label: 'Head office',
    lines: ['Ground Floor 7, Shree Radheshyam Elegance', "Near Mother's School, Vasna"],
    locality: 'Vadodara (Baroda)',
    region: 'Gujarat',
    postalCode: '390021',
    country: 'India',
    countryCode: 'IN',
    isPrimary: true,
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Shree+Radheshyam+Elegance%2C+Vasna%2C+Vadodara%2C+Gujarat+390021',
  },
  {
    id: 'gotri',
    label: 'Additional point of contact',
    lines: ['D-203 Prasit Residency, B/s Rudraraj Duplex', "Near Mother's School, Gotri"],
    locality: 'Vadodara (Baroda)',
    region: 'Gujarat',
    postalCode: '390021',
    country: 'India',
    countryCode: 'IN',
    isPrimary: false,
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Prasit+Residency%2C+Gotri%2C+Vadodara%2C+Gujarat+390021',
  },
] as const;

export const PRIMARY_ADDRESS = ADDRESSES[0];

export const OPENING_HOURS: OpeningHours = {
  days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  opens: '09:00',
  closes: '18:00',
  display: 'Mon – Sat, 9:00 AM – 6:00 PM',
} as const;

export const company = {
  /** Registered trading name. */
  legalName: 'Adarsh Insulation Company',
  /** Short form used in body copy and page titles. */
  shortName: 'Adarsh Insulation',
  tagline: 'Engineers & Contractors',

  /** The core positioning: both supplier and installer. Used in hero + meta. */
  positioning:
    'Insulation materials supplied and installed by one accountable partner — all major brands, executed by our own site crews.',

  founder: {
    name: 'Mr. Sadanand Chandaya Shetty',
    honorific: 'late proprietor',
    year: FOUNDED_YEAR,
  },

  primaryContact: {
    name: 'Prashant Shetty',
    phone: PHONES[0],
  },

  email: 'adarshinsulationco@gmail.com',
  gstin: '24EUSPS8005P1Z0',

  /** WhatsApp click-to-chat on the primary number. */
  whatsapp: {
    number: PRIMARY_PHONE.e164.replace('+', ''),
    url: `https://wa.me/${PRIMARY_PHONE.e164.replace('+', '')}`,
    prefilled: `https://wa.me/${PRIMARY_PHONE.e164.replace('+', '')}?text=${encodeURIComponent(
      "Hello Adarsh Insulation, I'd like a quote for an insulation requirement.",
    )}`,
  },

  serviceArea: {
    primary: 'Vadodara',
    region: 'Gujarat',
    macro: 'Western India industrial belt',
    /** Named areas for LocalBusiness.areaServed and copy. */
    places: [
      'Vadodara',
      'Nandesari',
      'Halol',
      'Ankleshwar',
      'Dahej',
      'Jhagadia',
      'Savli',
      'Padra',
      'Bharuch',
      'Ahmedabad',
      'Surat',
      'Gujarat',
      'Western India',
    ] as readonly string[],
  },

  /** Headline proof points. `value` is the number the counter animates to. */
  stats: [
    {
      id: 'years',
      value: yearsInBusiness(),
      suffix: '+',
      label: 'Years in business',
      detail: `Operating continuously since ${FOUNDED_YEAR}`,
    },
    {
      id: 'industries',
      value: 100,
      suffix: '+',
      label: 'Industries served',
      detail: 'Completed projects across more than 100 industrial plants',
    },
    {
      id: 'services',
      value: 11,
      suffix: '',
      label: 'Service lines',
      detail: 'Insulation, waterproofing, fabrication, painting, roofing and more',
    },
  ],

  social: {
    /** TODO(owner): add real profiles; empty entries are not rendered. */
    linkedin: '',
    facebook: '',
  },
} as const;

export type Company = typeof company;

/** `tel:` href for a phone number. */
export function telHref(phone: PhoneNumber): string {
  return `tel:${phone.e164}`;
}

/** `mailto:` href with an optional pre-filled subject. */
export function mailtoHref(subject?: string): string {
  const base = `mailto:${company.email}`;
  return subject ? `${base}?subject=${encodeURIComponent(subject)}` : base;
}

/** One-line address for inline use and structured data. */
export function formatAddressOneLine(address: PostalAddress): string {
  return [
    ...address.lines,
    `${address.locality} – ${address.postalCode}`,
    address.region,
    address.country,
  ].join(', ');
}
