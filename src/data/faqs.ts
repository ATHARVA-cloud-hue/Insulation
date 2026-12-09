/**
 * Site-wide FAQs. These power the /faq page, the home-page FAQ block and the
 * FAQPage structured data that search and AI answer engines read.
 *
 * Write answers answer-first: lead with the direct answer in the first
 * sentence, then add detail. That is what gets quoted.
 *
 * Service-specific questions live in the frontmatter of each file in
 * `src/content/services/` instead, so they appear on the relevant page.
 */
import { company, OPENING_HOURS, PRIMARY_ADDRESS, yearsInBusiness } from './company';

export interface Faq {
  readonly question: string;
  readonly answer: string;
  readonly category: 'Scope' | 'Working with us' | 'Technical' | 'Commercial';
}

export const faqs: readonly Faq[] = [
  {
    question: 'Do you supply insulation materials, or do you also install them?',
    answer: `Both. ${company.legalName} supplies insulation materials from all major manufacturers and carries out the on-site installation with our own crews. That means one contract, one accountable party and no gap between what was specified and what was fitted on your plant.`,
    category: 'Scope',
  },
  {
    question: 'Which areas do you work in?',
    answer: `We are based in ${PRIMARY_ADDRESS.locality}, ${PRIMARY_ADDRESS.region}, and work across the ${company.serviceArea.macro} — including the Nandesari, Halol, Savli, Padra, Ankleshwar, Dahej and Bharuch industrial belts. For shutdown and project work we mobilise crews to site.`,
    category: 'Scope',
  },
  {
    question: 'How long has Adarsh Insulation been in business?',
    answer: `Since ${company.founder.year} — ${yearsInBusiness()} years. The company was founded by our ${company.founder.honorific}, ${company.founder.name}, and has completed work in more than 100 industries over three decades.`,
    category: 'Working with us',
  },
  {
    question: 'Can you work during a plant shutdown or turnaround?',
    answer:
      'Yes. Shutdown and turnaround work is a core part of what we do. We plan the sequence against your outage window, mobilise the crew size the schedule needs, and work to the permit and safety regime of your plant so the unit comes back on line on time.',
    category: 'Working with us',
  },
  {
    question: 'How do I get a quotation?',
    answer: `Send us the scope and we will come back with a written quotation. Call ${company.primaryContact.phone.display}, message us on WhatsApp, email ${company.email}, or use the quote form on this site. Useful details: the service you need, the plant location, approximate quantities or line sizes, operating temperatures, and your target dates. Office hours are ${OPENING_HOURS.display}.`,
    category: 'Commercial',
  },
  {
    question: 'Do you handle both hot and cold insulation?',
    answer:
      'Yes. Hot insulation covers steam, thermic fluid, flue gas and furnace surfaces using mineral wool, ceramic fibre or calcium silicate. Cold insulation covers chilled water, brine and refrigeration lines using closed-cell nitrile rubber, PUF or XPS with a continuous vapour barrier to keep the surface above dew point.',
    category: 'Technical',
  },
  {
    question: 'Which insulation material is right for my application?',
    answer:
      'It depends on operating temperature, whether the service is hot or cold, the surrounding environment and the finish you need. As a guide: nitrile rubber and PUF for chilled and sub-ambient lines, glass wool to around 250 °C, stone wool to roughly 650 °C, calcium silicate and ceramic fibre above that. We survey the job and specify the material and thickness rather than guessing — tell us the duty and we will put it in writing.',
    category: 'Technical',
  },
  {
    question: 'What finish or cladding do you provide over the insulation?',
    answer:
      'Aluminium sheet, galvanised iron sheet, stainless steel, or glass-cloth and mastic finishes. Cladding protects the insulation from weather and mechanical damage, keeps the system efficient for its full service life, and gives the plant a clean, inspectable appearance.',
    category: 'Technical',
  },
  {
    question: 'Do you provide after-sales support and maintenance?',
    answer:
      'Yes. Insulation is only as good as its weakest metre, so we take on maintenance contracts and repair work on existing systems — including systems we did not originally install. Our after-sales service is one of the main reasons clients have stayed with us for decades.',
    category: 'Working with us',
  },
  {
    question: 'Are you GST registered?',
    answer: `Yes. Our GSTIN is ${company.gstin}. We issue proper tax invoices and can work against your standard purchase-order and vendor-registration process.`,
    category: 'Commercial',
  },
] as const;

export const faqCategories = ['Scope', 'Working with us', 'Technical', 'Commercial'] as const;
