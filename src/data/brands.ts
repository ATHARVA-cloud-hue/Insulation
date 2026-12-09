/**
 * Material brands Adarsh Insulation supplies.
 *
 * IMPORTANT — TRADEMARKS. These are registered marks belonging to their
 * owners. This site deliberately renders them as plain monochrome text tiles.
 * No brand logo is downloaded, hotlinked, recreated or scraped anywhere in this
 * repository.
 *
 * TODO(owner): if you hold written authorisation from a manufacturer or
 * distributor to display their logo, supply the approved artwork and we will
 * swap the text tile for it. Until then the text treatment is both safer and
 * visually more consistent. See GO-LIVE-CHECKLIST.md.
 */

export interface MaterialBrand {
  readonly id: string;
  readonly name: string;
  /** What we actually stock and fit from this maker. */
  readonly materials: string;
}

export const brands: readonly MaterialBrand[] = [
  {
    id: 'rockwool',
    name: 'Rockwool / ROXUL',
    materials: 'Stone-wool slabs, mattresses, pipe sections and loose wool',
  },
  {
    id: 'saint-gobain',
    name: 'Saint-Gobain',
    materials: 'Glass wool rolls, slabs and acoustic panels',
  },
  {
    id: 'armacell',
    name: 'Armacell',
    materials: 'Closed-cell elastomeric nitrile rubber for chilled and cold lines',
  },
  {
    id: 'jsw',
    name: 'JSW',
    materials: 'Colour-coated steel sheet and roofing profiles',
  },
] as const;

/** Generic material categories we supply regardless of brand. */
export const materialCategories: readonly string[] = [
  'Mineral and stone wool',
  'Glass wool',
  'Closed-cell nitrile rubber',
  'Expanded and extruded polystyrene',
  'Polyurethane and PIR',
  'Calcium silicate',
  'Ceramic fibre',
  'Aluminium and GI cladding sheet',
  'Bituminous waterproofing membrane',
  'Vapour barriers, foils and mastics',
] as const;
