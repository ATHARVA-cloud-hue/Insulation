import heroImage from '../assets/photos/hero-vessels.jpg';

/**
 * The home page hero photograph and the exact responsive configuration used to
 * render it.
 *
 * This lives in one place because two things have to agree byte for byte: the
 * `<Image>` in `Hero.astro`, and the `<link rel="preload">` in the document
 * head. A preload that does not resolve to the same candidate the `<img>` picks
 * downloads a *second* copy of the photograph — the opposite of the intended
 * effect, and on a slow connection that is the difference between passing and
 * failing the LCP budget. Importing the same constants in both places makes
 * them impossible to drift apart.
 */
export const HERO_IMAGE = heroImage;
export const HERO_WIDTHS = [640, 960, 1280, 1800, 2400] as const;
export const HERO_SIZES = '100vw';
export const HERO_ALT = 'Insulated process vessels and access scaffolding on an industrial plant';
