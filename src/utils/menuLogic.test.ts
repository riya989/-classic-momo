import test from 'node:test';
import assert from 'node:assert/strict';
import { menuItems, stallConfig } from '../config/stallConfig';
import {
  MENU_CATEGORIES,
  filterMenuItems,
  formatPriceDisplay,
  getCategoryCounts,
  getGoogleMapsDirectionsUrl,
  getTelHref,
  hasConfiguredInstagram,
} from './menuLogic';

test('menu contains all 14 required items with exact prices including Afghani Momos', () => {
  assert.equal(menuItems.length, 14);

  const expectedPrices: Record<string, string[]> = {
    'Veg Steam': ['₹60', '₹110'],
    'Veg Peri Peri': ['₹70', '₹130'],
    'Veg Fried': ['₹130', '₹130'],
    'Veg Kurkure': ['₹90', '₹170'],
    'Veg Cheese': ['₹90', '₹170'],
    'Paneer Steam': ['₹70', '₹120'],
    'Paneer Fried': ['₹80', '₹150'],
    'Paneer Peri Peri': ['₹80', '₹150'],
    'Paneer Kurkure': ['₹100', '₹190'],
    'Paneer Cheese': ['₹100', '₹190'],
    'Gravy Momo': ['₹90', '₹170'],
    'French Fries': ['₹80', '₹130'],
    'Peri Peri French Fries': ['₹80', '₹130'],
    'Afghani Momos': ['₹100'],
  };

  for (const [name, prices] of Object.entries(expectedPrices)) {
    const found = menuItems.find((item) => item.name === name);
    assert.ok(found, `Missing menu item: ${name}`);
    assert.deepEqual(found.prices, prices, `Price mismatch for ${name}`);
    assert.ok(found.alt.length > 15, `Alt text too short for ${name}`);
    assert.ok(found.image.startsWith('/src/assets/images/'), `Local image missing for ${name}`);
  }
});

test('filterMenuItems filters accurately by category', () => {
  assert.deepEqual(MENU_CATEGORIES, ['All', 'Veg Momos', 'Paneer Momos', 'Fries & Others']);
  assert.equal(filterMenuItems(menuItems, 'All').length, 14);
  assert.equal(filterMenuItems(menuItems, 'Veg Momos').length, 5);
  assert.equal(filterMenuItems(menuItems, 'Paneer Momos').length, 5);
  assert.equal(filterMenuItems(menuItems, 'Fries & Others').length, 4);

  const counts = getCategoryCounts(menuItems);
  assert.deepEqual(counts, {
    All: 14,
    'Veg Momos': 5,
    'Paneer Momos': 5,
    'Fries & Others': 4,
  });
});

test('formatPriceDisplay formats single and dual prices cleanly', () => {
  assert.equal(formatPriceDisplay(['₹60', '₹110']), '₹60  |  ₹110');
  assert.equal(formatPriceDisplay(['₹100']), '₹100');
});

test('location directions URL, tel href, and Instagram visibility match config', () => {
  assert.equal(stallConfig.latitude, 19.3633585);
  assert.equal(stallConfig.longitude, 72.8595154);
  assert.equal(
    getGoogleMapsDirectionsUrl(stallConfig.latitude, stallConfig.longitude),
    'https://www.google.com/maps/dir/?api=1&destination=19.3633585,72.8595154',
  );
  assert.equal(getTelHref(stallConfig.phone), 'tel:+919876543210');
  assert.equal(hasConfiguredInstagram(stallConfig.instagramUrl), false);
  assert.equal(hasConfiguredInstagram('https://instagram.com/example'), true);
});

test('bestseller badges highlight Afghani Momos and Paneer Kurkure cleanly', () => {
  const afghani = menuItems.find((item) => item.name === 'Afghani Momos');
  const paneerKurkure = menuItems.find((item) => item.name === 'Paneer Kurkure');
  const badged = menuItems.filter((item) => Boolean(item.badge));

  assert.equal(afghani?.badge, "Chef's Choice");
  assert.equal(paneerKurkure?.badge, 'Popular');
  assert.ok(badged.length >= 2 && badged.length <= 5, 'Keep bestseller badges selective');
});

