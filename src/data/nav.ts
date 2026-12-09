/** Site navigation. Edit here to change the header, footer and sitemap order. */

import { normalisePath } from '../lib/paths';

export interface NavItem {
  readonly label: string;
  readonly href: string;
  /** Shown in the footer column grouping. */
  readonly group?: 'Company' | 'What we do' | 'Proof';
}

export const mainNav: readonly NavItem[] = [
  { label: 'Services', href: '/services', group: 'What we do' },
  { label: 'Industries', href: '/industries', group: 'What we do' },
  { label: 'Projects', href: '/projects', group: 'Proof' },
  { label: 'Clients', href: '/clients', group: 'Proof' },
  { label: 'About', href: '/about', group: 'Company' },
  { label: 'FAQ', href: '/faq', group: 'Company' },
  { label: 'Contact', href: '/contact', group: 'Company' },
] as const;

export const footerGroups = ['What we do', 'Proof', 'Company'] as const;

/**
 * Marks the active nav item, including child routes.
 * `/services/thermal-insulation-hot-and-cold` activates `/services`.
 */
export function isActivePath(href: string, currentPath: string): boolean {
  const target = normalisePath(href);
  const current = normalisePath(currentPath);
  if (target === '/') return current === '/';
  return current === target || current.startsWith(`${target}/`);
}
