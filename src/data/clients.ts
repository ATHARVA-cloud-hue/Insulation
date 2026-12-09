/**
 * Client roster, taken verbatim from the company profile document.
 *
 * TODO(owner): confirm this list is approved for public display. Some plants
 * require written consent before a contractor names them publicly. Remove any
 * entry that has not been cleared — see GO-LIVE-CHECKLIST.md.
 *
 * Rendered as text tiles only. No client logo is reproduced anywhere on this
 * site: those marks are their trademarks, not ours to publish.
 */

export type ClientSector =
  | 'Pharmaceutical'
  | 'Chemical & Petrochemical'
  | 'Metal & Electrical'
  | 'Glass'
  | 'Polymers & Materials'
  | 'Process Equipment'
  | 'Food & Salt';

export interface Client {
  readonly name: string;
  /** Extra context shown beneath the name, e.g. a unit or location. */
  readonly note?: string;
  readonly sector: ClientSector;
}

export const clients: readonly Client[] = [
  // --- Pharmaceutical -----------------------------------------------------
  { name: 'Sun Pharmaceutical Industries Ltd', sector: 'Pharmaceutical' },
  { name: 'BDR Pharmaceuticals International Pvt Ltd', sector: 'Pharmaceutical' },
  { name: 'BDR Life Science Pvt Ltd', sector: 'Pharmaceutical' },
  { name: 'Farmson Basic Drugs Pvt Ltd', sector: 'Pharmaceutical' },
  { name: 'Mepro Pharmaceuticals Pvt Ltd', sector: 'Pharmaceutical' },
  { name: 'Advance MedTech Solutions', sector: 'Pharmaceutical' },

  // --- Chemical & petrochemical -------------------------------------------
  { name: 'Deepak Nitrite Ltd', note: 'Nandesari', sector: 'Chemical & Petrochemical' },
  { name: 'INEOS Styrolution A.B.S. Ltd', sector: 'Chemical & Petrochemical' },
  { name: 'UPL / United Phosphorus Ltd', note: 'Halol', sector: 'Chemical & Petrochemical' },
  { name: 'Rubamin Ltd', note: 'Halol', sector: 'Chemical & Petrochemical' },
  { name: 'DuPont India Pvt Ltd', sector: 'Chemical & Petrochemical' },
  { name: 'Anmol Antioxidants Pvt Ltd', sector: 'Chemical & Petrochemical' },

  // --- Metal & electrical --------------------------------------------------
  {
    name: 'Grasim Industries Ltd',
    note: 'Unit of Aditya Birla Insulators',
    sector: 'Metal & Electrical',
  },
  { name: 'Crompton Greaves Ltd', sector: 'Metal & Electrical' },
  { name: 'Philips India Ltd', sector: 'Metal & Electrical' },
  { name: 'Johnson Controls', sector: 'Metal & Electrical' },

  // --- Glass ---------------------------------------------------------------
  { name: 'Schott Glass India Pvt Ltd', sector: 'Glass' },

  // --- Polymers & materials -------------------------------------------------
  { name: 'Royal Cushion Vinyl Products Ltd', sector: 'Polymers & Materials' },
  { name: 'Tide Industries', sector: 'Polymers & Materials' },

  // --- Process equipment ----------------------------------------------------
  { name: 'IDMC Limited', sector: 'Process Equipment' },
  { name: 'IUS Equipments Pvt Ltd', sector: 'Process Equipment' },

  // --- Food & salt ----------------------------------------------------------
  { name: 'Super Salt', sector: 'Food & Salt' },
] as const;

/** Display order for the sector groupings on /clients. */
export const clientSectorOrder: readonly ClientSector[] = [
  'Pharmaceutical',
  'Chemical & Petrochemical',
  'Metal & Electrical',
  'Process Equipment',
  'Glass',
  'Polymers & Materials',
  'Food & Salt',
] as const;

export function clientsBySector(): { sector: ClientSector; items: readonly Client[] }[] {
  return clientSectorOrder
    .map((sector) => ({
      sector,
      items: clients.filter((client) => client.sector === sector),
    }))
    .filter((group) => group.items.length > 0);
}

/**
 * Testimonials.
 * TODO(owner): collect two or three short quotes from plant maintenance heads
 * (name, role, company, one or two sentences). The section is hidden entirely
 * while this array is empty — no placeholder quotes are ever shown.
 */
export interface Testimonial {
  readonly quote: string;
  readonly author: string;
  readonly role: string;
  readonly company: string;
}

export const testimonials: readonly Testimonial[] = [] as const;
