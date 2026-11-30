import type { MenuFilterCategory, MenuItem } from '../config/stallConfig';

export const MENU_CATEGORIES: readonly MenuFilterCategory[] = [
  'All',
  'Veg Momos',
  'Paneer Momos',
  'Fries & Others',
] as const;

export function filterMenuItems(
  items: readonly MenuItem[],
  category: MenuFilterCategory,
): MenuItem[] {
  if (category === 'All') {
    return [...items];
  }
  return items.filter((item) => item.category === category);
}

export function getCategoryCounts(
  items: readonly MenuItem[],
): Record<MenuFilterCategory, number> {
  const counts: Record<MenuFilterCategory, number> = {
    All: items.length,
    'Veg Momos': 0,
    'Paneer Momos': 0,
    'Fries & Others': 0,
  };

  for (const item of items) {
    counts[item.category] += 1;
  }

  return counts;
}

/**
 * Formats single or dual prices cleanly without inventing column labels.
 * Example: ["₹60", "₹110"] -> "₹60 | ₹110", ["₹100"] -> "₹100"
 */
export function formatPriceDisplay(prices: readonly string[]): string {
  return prices.join('  |  ');
}

export function getGoogleMapsDirectionsUrl(latitude: number, longitude: number): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;
}

export function getTelHref(phone: string): string {
  const sanitized = phone.replace(/[^\d+]/g, '');
  return `tel:${sanitized}`;
}

export function hasConfiguredInstagram(instagramUrl: string): boolean {
  return instagramUrl.trim().length > 0;
}
