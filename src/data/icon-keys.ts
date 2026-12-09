/**
 * The canonical list of pictogram keys.
 *
 * Kept free of any component imports so it can be used by `src/content.config.ts`
 * (Zod validation) and by the icon registry alike. Adding a pictogram means:
 *   1. add its key here,
 *   2. add the matching `.astro` file in `src/components/icons/`,
 *   3. register it in `src/components/icons/registry.ts`.
 * TypeScript then fails the build if any of the three is missing.
 */

export const SERVICE_ICON_KEYS = [
  'pipe-insulation',
  'acoustic-waves',
  'deck',
  'waterproof-droplet',
  'pipe-coating',
  'fabrication-weld',
  'spray-paint',
  'scaffold',
  'turbo-ventilator',
  'chimney',
  'wrench-maintenance',
] as const;

export const INDUSTRY_ICON_KEYS = [
  'chemical',
  'petrochemical',
  'metal',
  'pharmaceutical',
  'piping-tank',
  'process-equipment',
  'salt-sugar',
  'glass',
] as const;

export const UTILITY_ICON_KEYS = [
  'phone',
  'whatsapp',
  'mail',
  'pin',
  'clock',
  'arrow-right',
  'check',
  'shield',
  'handshake',
  'thermometer',
  'menu',
  'close',
  'quote',
  'spark',
] as const;

export const ICON_KEYS = [
  ...SERVICE_ICON_KEYS,
  ...INDUSTRY_ICON_KEYS,
  ...UTILITY_ICON_KEYS,
] as const;

export type ServiceIconKey = (typeof SERVICE_ICON_KEYS)[number];
export type IndustryIconKey = (typeof INDUSTRY_ICON_KEYS)[number];
export type UtilityIconKey = (typeof UTILITY_ICON_KEYS)[number];
export type IconKey = (typeof ICON_KEYS)[number];
