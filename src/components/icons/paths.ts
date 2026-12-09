/**
 * ============================================================================
 * THE PICTOGRAM SET
 * ============================================================================
 * One bespoke pictogram per service and per industry, drawn specifically for
 * this site. All of them are:
 *
 *   - inline SVG — no icon font, no external CDN, nothing to request
 *   - stroke-based on a 24×24 grid, so they share one optical weight
 *   - drawn in `currentColor`, so they theme from the surrounding text colour
 *   - compatible with the draw-on-scroll animation in `src/lib/reveal.ts`,
 *     which measures each path's length and animates `stroke-dashoffset`
 *
 * To add one: add the key to `src/data/icon-keys.ts`, then add it here.
 * TypeScript enforces that the two stay in step — a missing entry is a build
 * error, not a blank space on the page.
 */
import type { IconKey } from '../../data/icon-keys';

export interface IconDefinition {
  /** Inner SVG markup. Stroke attributes are inherited from the <svg>. */
  readonly body: string;
  /** Icons that carry meaning on their own get a title for screen readers. */
  readonly title?: string;
  /** Solid icons opt out of the shared stroke styling. */
  readonly filled?: boolean;
}

export const ICON_VIEWBOX = '0 0 24 24';

export const icons: Record<IconKey, IconDefinition> = {
  // ===========================================================================
  // SERVICES
  // ===========================================================================

  /** A pipe cut through, showing bore, insulation layer and outer cladding. */
  'pipe-insulation': {
    title: 'Pipe insulation',
    body: `
      <circle cx="7" cy="12" r="5.2" />
      <circle cx="7" cy="12" r="3.3" />
      <circle cx="7" cy="12" r="1.4" />
      <path d="M7 6.8h12" />
      <path d="M7 17.2h12" />
      <path d="M13 6.8v10.4" />
      <path d="M16.5 6.8v10.4" />
    `,
  },

  /** A wedge-profile acoustic panel with sound arcs breaking against it. */
  'acoustic-waves': {
    title: 'Acoustic insulation',
    body: `
      <path d="M4 4v16" />
      <path d="M4 4l3 2-3 2 3 2-3 2 3 2-3 2 3 2-3 2" />
      <path d="M12 8.2a5 5 0 0 1 0 7.6" />
      <path d="M15.4 5.8a9 9 0 0 1 0 12.4" />
      <path d="M18.8 3.5a13 13 0 0 1 0 17" />
    `,
  },

  /** A trapezoidal metal deck with an insulation layer laid over it. */
  deck: {
    title: 'Over-deck and under-deck insulation',
    body: `
      <path d="M2 14l3-3 3 3 3-3 3 3 3-3 3 3" />
      <path d="M2 18l3-3 3 3 3-3 3 3 3-3 3 3" />
      <path d="M3 9h18" />
      <path d="M3 6h18" />
      <path d="M3 6v3" />
      <path d="M21 6v3" />
    `,
  },

  /** A droplet deflected by a membrane line. */
  'waterproof-droplet': {
    title: 'Water proofing',
    body: `
      <path d="M12 3.2c3 3.6 4.8 6.1 4.8 8.3a4.8 4.8 0 0 1-9.6 0c0-2.2 1.8-4.7 4.8-8.3z" />
      <path d="M9.7 11.6a2.4 2.4 0 0 0 1.4 2.9" />
      <path d="M2.5 19.5h19" />
      <path d="M4.5 22h3" />
      <path d="M10.5 22h3" />
      <path d="M16.5 22h3" />
    `,
  },

  /** A pipe wrapped in a helical coating tape. */
  'pipe-coating': {
    title: 'Pipe coating',
    body: `
      <path d="M2.5 8.5h19" />
      <path d="M2.5 15.5h19" />
      <path d="M5 8.5c1.6 0 1.6 7 3.2 7" />
      <path d="M9.8 8.5c1.6 0 1.6 7 3.2 7" />
      <path d="M14.6 8.5c1.6 0 1.6 7 3.2 7" />
      <ellipse cx="2.5" cy="12" rx="1.1" ry="3.5" />
    `,
  },

  /** An upright welded to a base plate, with fillet welds and sparks. */
  'fabrication-weld': {
    title: 'Fabrication and erection',
    body: `
      <path d="M3 16h18" />
      <path d="M3 19.5h18" />
      <path d="M3 16v3.5" />
      <path d="M21 16v3.5" />
      <path d="M9.8 16V8h4.4v8" />
      <path d="M7.6 16a2.2 2.2 0 0 1 2.2-2.2" />
      <path d="M16.4 16a2.2 2.2 0 0 0-2.2-2.2" />
      <path d="M12 5.5V3" />
      <path d="M8.4 6.2L7 4.6" />
      <path d="M15.6 6.2L17 4.6" />
    `,
  },

  /** An aerosol/spray canister throwing a mist. */
  'spray-paint': {
    title: 'Painting and sand blasting',
    body: `
      <rect x="5.5" y="7.5" width="7.5" height="13" rx="1.8" />
      <path d="M7.8 7.5V5h2.9v2.5" />
      <path d="M9.2 5V3.2" />
      <path d="M5.5 12h7.5" />
      <path d="M15.5 5.6h1.6" />
      <path d="M18.4 8.2H20" />
      <path d="M15.8 10.8h1.6" />
      <path d="M18.8 13.4h1.6" />
    `,
  },

  /** A scaffold bay with ledgers, standards and diagonal bracing. */
  scaffold: {
    title: 'Scaffolding',
    body: `
      <path d="M5 3v18" />
      <path d="M19 3v18" />
      <path d="M3 7h18" />
      <path d="M3 14h18" />
      <path d="M5 7l14 7" />
      <path d="M19 7L5 14" />
      <path d="M5 14l14 7" />
      <path d="M19 14L5 21" />
    `,
  },

  /** A turbine ventilator head on its roof throat, with rotation arrows. */
  'turbo-ventilator': {
    title: 'Turbo ventilator',
    body: `
      <ellipse cx="12" cy="9" rx="6" ry="2.4" />
      <path d="M6 9v2.4a6 2.4 0 0 0 12 0V9" />
      <path d="M9 7.1v6.2" />
      <path d="M12 6.6v6.8" />
      <path d="M15 7.1v6.2" />
      <path d="M9.5 15.2h5l1.5 3h-8z" />
      <path d="M4.5 19.8l5-2.6" />
      <path d="M19.5 19.8l-5-2.6" />
    `,
  },

  /** A tall stack with maintenance bands and an access ladder. */
  chimney: {
    title: 'Boiler chimney',
    body: `
      <path d="M8.5 21V5.5L12 3l3.5 2.5V21" />
      <path d="M8.5 8.5h7" />
      <path d="M8.5 13h7" />
      <path d="M8.5 17.5h7" />
      <path d="M4 21h16" />
      <path d="M17.8 7v12" />
      <path d="M20.2 7v12" />
      <path d="M17.8 10h2.4" />
      <path d="M17.8 13h2.4" />
      <path d="M17.8 16h2.4" />
    `,
  },

  /** A spanner crossed with a gear tooth ring. */
  'wrench-maintenance': {
    title: 'Insulation maintenance',
    body: `
      <path d="M14.8 3.4a4.6 4.6 0 0 0-5.6 5.9L3.6 14.9a2 2 0 0 0 2.8 2.8l5.6-5.6a4.6 4.6 0 0 0 5.9-5.6l-2.6 2.6-2.5-.6-.6-2.5z" />
      <circle cx="17.5" cy="17.5" r="3.5" />
      <path d="M17.5 13.3v-1.1" />
      <path d="M17.5 22.8v-1.1" />
      <path d="M21.7 17.5h-1.1" />
      <path d="M14.4 17.5h-1.1" />
    `,
  },

  // ===========================================================================
  // INDUSTRIES
  // ===========================================================================

  /** Reaction flask with rising vapour. */
  chemical: {
    title: 'Chemical industry',
    body: `
      <path d="M10 3v6.2L4.8 18a2 2 0 0 0 1.7 3h11a2 2 0 0 0 1.7-3L14 9.2V3" />
      <path d="M8.5 3h7" />
      <path d="M7.1 14h9.8" />
      <circle cx="10.4" cy="17.3" r="1" />
      <circle cx="13.6" cy="18.6" r="0.7" />
    `,
  },

  /** Distillation column with trays and tie-in piping. */
  petrochemical: {
    title: 'Petrochemical industry',
    body: `
      <path d="M8 21V6a3 3 0 0 1 6 0v15" />
      <path d="M8 10h6" />
      <path d="M8 14h6" />
      <path d="M8 18h6" />
      <path d="M14 8h4v13" />
      <path d="M4 21h17" />
      <path d="M4 16h4" />
      <path d="M4 16v5" />
      <path d="M11 3V1.5" />
    `,
  },

  /** Structural I-beam section — the universal mark of the metal industry. */
  metal: {
    title: 'Metal industry',
    body: `
      <path d="M4 4.5h16" />
      <path d="M4 8h16" />
      <path d="M4 4.5V8" />
      <path d="M20 4.5V8" />
      <path d="M10.4 8v8" />
      <path d="M13.6 8v8" />
      <path d="M4 16h16" />
      <path d="M4 19.5h16" />
      <path d="M4 16v3.5" />
      <path d="M20 16v3.5" />
    `,
  },

  /** Capsule and a cross for clinical-grade work. */
  pharmaceutical: {
    title: 'Pharmaceutical industry',
    body: `
      <rect x="2.5" y="5.5" width="13" height="7" rx="3.5" />
      <path d="M9 5.5v7" />
      <path d="M18 13.5v7.5" />
      <path d="M14.25 17.25h7.5" />
      <path d="M5 16.5h6" />
      <path d="M5 20h6" />
    `,
  },

  /** A pipe spool next to a storage tank. */
  'piping-tank': {
    title: 'Piping and tank manufacturing',
    body: `
      <ellipse cx="6" cy="7" rx="3.4" ry="1.5" />
      <path d="M2.6 7v10a3.4 1.5 0 0 0 6.8 0V7" />
      <path d="M2.6 12h6.8" />
      <path d="M13 21v-7a2 2 0 0 1 2-2h2" />
      <path d="M17 8h4v4h-4z" />
      <path d="M17 10h-4" />
      <path d="M13 8v4" />
      <path d="M11 21h10" />
    `,
  },

  /** A skid-mounted vessel with a gauge. */
  'process-equipment': {
    title: 'Process-equipment manufacturing',
    body: `
      <rect x="4" y="6" width="12" height="10" rx="2" />
      <circle cx="10" cy="11" r="2.6" />
      <path d="M10 9.4V11l1.1 1.1" />
      <path d="M16 9h3.5" />
      <path d="M16 13h3.5" />
      <path d="M19.5 7v8" />
      <path d="M3 19h18" />
      <path d="M6 16v3" />
      <path d="M14 16v3" />
    `,
  },

  /** Evaporator pan with crystals. */
  'salt-sugar': {
    title: 'Salt and sugar industry',
    body: `
      <path d="M3 10h18l-2 9a2 2 0 0 1-2 1.6H7A2 2 0 0 1 5 19z" />
      <path d="M8 10V7.5" />
      <path d="M12 10V6" />
      <path d="M16 10V7.5" />
      <path d="M12 3.2l1.3 1.4L12 6l-1.3-1.4z" />
      <path d="M7.5 14.5h9" />
    `,
  },

  /** A formed glass vessel coming off the line, with furnace heat either side. */
  glass: {
    title: 'Glass manufacturing',
    body: `
      <path d="M9.8 3h4.4v3.4l2 2.8a4 4 0 0 1 .8 2.4V19a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-7.4a4 4 0 0 1 .8-2.4l2-2.8z" />
      <path d="M7 13.5h10" />
      <path d="M3.4 6h2.2" />
      <path d="M2.6 9.5h3" />
      <path d="M18.4 6h2.2" />
      <path d="M18.4 9.5h3" />
    `,
  },

  // ===========================================================================
  // UTILITY
  // ===========================================================================

  phone: {
    body: `<path d="M6.6 3h3l1.5 3.8-1.9 1.2a11 11 0 0 0 5.8 5.8l1.2-1.9L20 13.4v3a1.6 1.6 0 0 1-1.8 1.6A15.5 15.5 0 0 1 5 4.8 1.6 1.6 0 0 1 6.6 3z" />`,
  },

  /** A chat bubble with a handset — deliberately not the WhatsApp trademark. */
  whatsapp: {
    body: `
      <path d="M3.5 20.5l1.4-4.1A8.2 8.2 0 1 1 8 19.3z" />
      <path d="M9 9.2h1.6l.8 2-1 .7a5.4 5.4 0 0 0 2.8 2.8l.7-1 2 .8V16a1 1 0 0 1-1.1 1 7.6 7.6 0 0 1-6.9-6.9A1 1 0 0 1 9 9.2z" />
    `,
  },

  mail: {
    body: `
      <rect x="2.6" y="5" width="18.8" height="14" rx="2" />
      <path d="M3.4 6.6L12 12.8l8.6-6.2" />
    `,
  },

  pin: {
    body: `
      <path d="M12 21.5s7-6.1 7-11.1a7 7 0 1 0-14 0c0 5 7 11.1 7 11.1z" />
      <circle cx="12" cy="10" r="2.6" />
    `,
  },

  clock: {
    body: `
      <circle cx="12" cy="12" r="9" />
      <path d="M12 6.8V12l3.4 2.1" />
    `,
  },

  'arrow-right': {
    body: `
      <path d="M4 12h15.5" />
      <path d="M13.5 6l6 6-6 6" />
    `,
  },

  check: {
    body: `<path d="M4.5 12.8l4.8 4.7L19.5 7" />`,
  },

  shield: {
    body: `
      <path d="M12 2.8l7.5 2.9v6c0 4.6-3.1 8.5-7.5 9.5-4.4-1-7.5-4.9-7.5-9.5v-6z" />
      <path d="M8.8 12.2l2.3 2.3 4.1-4.6" />
    `,
  },

  /** Two interlocking links — supply and installation joined in one chain. */
  handshake: {
    body: `
      <rect x="2" y="8" width="12" height="8" rx="4" />
      <rect x="10" y="8" width="12" height="8" rx="4" />
    `,
  },

  thermometer: {
    body: `
      <path d="M10 14.8V5.5a2 2 0 1 1 4 0v9.3a4.2 4.2 0 1 1-4 0z" />
      <path d="M12 9.5v7.2" />
      <path d="M15.5 7h3" />
      <path d="M15.5 10.5h2" />
    `,
  },

  menu: {
    body: `
      <path d="M3.5 7h17" />
      <path d="M3.5 12h17" />
      <path d="M3.5 17h17" />
    `,
  },

  close: {
    body: `
      <path d="M5.5 5.5l13 13" />
      <path d="M18.5 5.5l-13 13" />
    `,
  },

  quote: {
    body: `
      <path d="M9.5 6.5C6.6 7.6 5 10 5 13v4.5h5.5V11H8c0-1.6.6-2.8 1.5-3.4z" />
      <path d="M19 6.5C16.1 7.6 14.5 10 14.5 13v4.5H20V11h-2.5c0-1.6.6-2.8 1.5-3.4z" />
    `,
  },

  spark: {
    body: `
      <path d="M12 2.8l2.1 5.6 5.6 2.1-5.6 2.1L12 18.2l-2.1-5.6-5.6-2.1 5.6-2.1z" />
      <path d="M19 17l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" />
    `,
  },
};
