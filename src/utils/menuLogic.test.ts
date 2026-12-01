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

test('menu contains all 14 updated items with exact prices from the new menu', () => {
  assert.equal(menuItems.length, 14);

  const expectedPrices: Record<string, string[]> = {
    'Veg Steam': ['₹60', '₹110'],
    'Veg Fried': ['₹70', '₹130'],
    'Veg Kurkure': ['₹90', '₹170'],
    'Veg Cheese': ['₹90', '₹170'],
    'Paneer Steam': ['₹70', '₹120'],
    'Paneer Fried': ['₹80', '₹150'],
    'Paneer Peri Peri': ['₹80', '₹150'],
    'Paneer Kurkure': ['₹100', '₹190'],
    'Paneer Cheese': ['₹100', '₹190'],
    'Afghani Momo': ['₹110', '₹200'],
    'Gravy Momo': ['₹100', '₹190'],
    Burger: ['₹69'],
    'Cheese Burger': ['₹110'],
    'Peri Peri Cheese Burger': ['₹120'],
  };

  for (const [name, prices] of Object.entries(expectedPrices)) {
    const found = menuItems.find((item) => item.name === name);
    assert.ok(found, `Missing menu item: ${name}`);
    assert.deepEqual(found.prices, prices, `Price mismatch for ${name}`);
    assert.ok(found.alt.length > 15, `Alt text too short for ${name}`);
    assert.ok(found.image.startsWith('/src/assets/images/'), `Local image missing for ${name}`);
  }
});

test('filterMenuItems filters accurately across updated categories', () => {
  assert.deepEqual(MENU_CATEGORIES, [
    'All',
    'Veg Momos',
    'Paneer Momos',
    'Special Momos',
    'Burger',
  ]);
  assert.equal(filterMenuItems(menuItems, 'All').length, 14);
  assert.equal(filterMenuItems(menuItems, 'Veg Momos').length, 4);
  assert.equal(filterMenuItems(menuItems, 'Paneer Momos').length, 5);
  assert.equal(filterMenuItems(menuItems, 'Special Momos').length, 2);
  assert.equal(filterMenuItems(menuItems, 'Burger').length, 3);

  const counts = getCategoryCounts(menuItems);
  assert.deepEqual(counts, {
    All: 14,
    'Veg Momos': 4,
    'Paneer Momos': 5,
    'Special Momos': 2,
    Burger: 3,
  });
});

test('formatPriceDisplay formats Half/Full and single prices cleanly', () => {
  assert.equal(
    formatPriceDisplay(['₹60', '₹110'], ['Half (6)', 'Full (12)']),
    'Half (6) ₹60  |  Full (12) ₹110',
  );
  assert.equal(formatPriceDisplay(['₹69']), '₹69');
});

test('stall config reflects Pooja Jha, placeholder number 1234567890, disabled calling, and exact coordinates', () => {
  assert.equal(stallConfig.chefName, 'Pooja Jha');
  assert.ok(stallConfig.chefImage.includes('female_chef_pooja_portrait'));
  assert.equal(stallConfig.phone, '1234567890');
  assert.equal(stallConfig.phoneDisplay, '1234567890');
  assert.equal(stallConfig.callEnabled, false);
  assert.equal(stallConfig.latitude, 19.3633585);
  assert.equal(stallConfig.longitude, 72.8595154);
  assert.equal(
    getGoogleMapsDirectionsUrl(stallConfig.latitude, stallConfig.longitude),
    'https://www.google.com/maps/dir/?api=1&destination=19.3633585,72.8595154',
  );
  assert.equal(getTelHref(stallConfig.phone), 'tel:1234567890');
  assert.equal(hasConfiguredInstagram(stallConfig.instagramUrl), false);
});

test('bestseller badges highlight Afghani Momo and Paneer Kurkure cleanly', () => {
  const afghani = menuItems.find((item) => item.name === 'Afghani Momo');
  const paneerKurkure = menuItems.find((item) => item.name === 'Paneer Kurkure');
  const badged = menuItems.filter((item) => Boolean(item.badge));

  assert.equal(afghani?.badge, "Chef's Choice");
  assert.equal(paneerKurkure?.badge, 'Popular');
  assert.ok(badged.length >= 2 && badged.length <= 5, 'Keep bestseller badges selective');
});
