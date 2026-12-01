import type { MenuFilterCategory, MenuItem } from '../config/stallConfig';

export const MENU_CATEGORIES: readonly MenuFilterCategory[] = [
  'All',
  'Veg Momos',
  'Paneer Momos',
  'Special Momos',
  'Burger',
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
    'Special Momos': 0,
    Burger: 0,
  };

  for (const item of items) {
    counts[item.category] += 1;
  }

  return counts;
}

/**
 * Formats single or Half (6) / Full (12) prices cleanly for accessible labels and summaries.
 */
export function formatPriceDisplay(
  prices: readonly string[],
  portionLabels?: readonly [string, string],
): string {
  if (prices.length === 2 && portionLabels) {
    return `${portionLabels[0]} ${prices[0]}  |  ${portionLabels[1]} ${prices[1]}`;
  }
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
