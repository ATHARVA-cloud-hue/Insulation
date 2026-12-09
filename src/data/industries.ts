/**
 * Industries served. Edit the list, the names or the copy here — the
 * /industries page, the home-page grid and the structured data all follow.
 */
import type { IndustryIconKey } from './icon-keys';

export interface Industry {
  readonly id: string;
  readonly name: string;
  readonly icon: IndustryIconKey;
  /** Answer-first: what we actually insulate in this sector. */
  readonly summary: string;
  /** The concrete assets our crews work on. */
  readonly applications: readonly string[];
}

export const industries: readonly Industry[] = [
  {
    id: 'chemical',
    name: 'Chemical',
    icon: 'chemical',
    summary:
      'Hot and cold insulation for reactors, heat exchangers and process lines where surface temperature control and condensation prevention are safety requirements.',
    applications: [
      'Reactors and agitated vessels',
      'Heat exchangers',
      'Process piping',
      'Storage tanks',
    ],
  },
  {
    id: 'petrochemical',
    name: 'Petrochemical',
    icon: 'petrochemical',
    summary:
      'Thermal and acoustic insulation, cladding and fireproof detailing for refinery and petrochemical units, including shutdown and turnaround work.',
    applications: [
      'Columns and towers',
      'Steam and condensate lines',
      'Compressor acoustic enclosures',
      'Flare and duct systems',
    ],
  },
  {
    id: 'metal',
    name: 'Metal',
    icon: 'metal',
    summary:
      'High-temperature insulation for furnaces, ducting and flue-gas paths, plus structural fabrication and erection around hot equipment.',
    applications: [
      'Furnaces and kilns',
      'Flue-gas ducting',
      'Ladles and launders',
      'Hot-air piping',
    ],
  },
  {
    id: 'pharmaceutical',
    name: 'Pharmaceutical',
    icon: 'pharmaceutical',
    summary:
      'Hygienic, cleanable insulation systems for chilled water, brine, purified-water and steam services where condensation and contamination are unacceptable.',
    applications: [
      'Chilled water and brine lines',
      'Purified water loops',
      'Clean steam distribution',
      'AHU and duct insulation',
    ],
  },
  {
    id: 'piping-tank',
    name: 'Piping & Tank Manufacturing',
    icon: 'piping-tank',
    summary:
      'Shop-floor and site insulation plus aluminium or GI cladding for fabricated piping spools and storage tanks, finished to client specification.',
    applications: [
      'Pipe spool insulation',
      'Tank shell and roof insulation',
      'Metal cladding and lagging',
      'Pipe coating and wrapping',
    ],
  },
  {
    id: 'process-equipment',
    name: 'Process-Equipment Manufacturing',
    icon: 'process-equipment',
    summary:
      'Insulation and finishing of OEM equipment before dispatch — dryers, autoclaves, jacketed vessels and skid packages built to repeatable standards.',
    applications: ['Dryers and evaporators', 'Autoclaves', 'Jacketed vessels', 'Packaged skids'],
  },
  {
    id: 'salt-sugar',
    name: 'Salt & Sugar',
    icon: 'salt-sugar',
    summary:
      'Corrosion-aware insulation and waterproofing for evaporators, pans and vapour lines in humid, saline and highly corrosive plant environments.',
    applications: [
      'Evaporator bodies',
      'Vapour and juice lines',
      'Boiling pans',
      'Roof and deck waterproofing',
    ],
  },
  {
    id: 'glass',
    name: 'Glass Manufacturing',
    icon: 'glass',
    summary:
      'Refractory-adjacent and high-temperature insulation around furnaces, lehrs and annealing lines, with heat-shielding for operator safety.',
    applications: [
      'Furnace surrounds',
      'Lehr and annealing ovens',
      'Hot-air and exhaust ducting',
      'Personnel heat shielding',
    ],
  },
] as const;

/**
 * The value proposition that applies across every sector. Shown on the
 * industries page and the home-page benefits strip.
 */
export const insulationBenefits = [
  {
    id: 'energy',
    title: 'Lower energy cost',
    body: 'Correctly specified insulation cuts heat loss from hot surfaces and heat gain into chilled systems, so boilers and chillers do less work for the same process output.',
    icon: 'thermometer',
  },
  {
    id: 'condensation',
    title: 'Condensation control',
    body: 'Cold-side insulation with a continuous vapour barrier keeps surface temperature above dew point — no dripping lines, no corrosion under insulation, no contamination risk.',
    icon: 'waterproof-droplet',
  },
  {
    id: 'safety',
    title: 'Personnel safety',
    body: 'Hot surfaces in reach of operators are brought down to safe-to-touch temperatures, and acoustic treatment reduces noise exposure around compressors and blowers.',
    icon: 'shield',
  },
  {
    id: 'process',
    title: 'Process stability',
    body: 'Stable line and vessel temperatures mean fewer excursions, tighter control of product quality and less wasted batch time.',
    icon: 'spark',
  },
] as const;
