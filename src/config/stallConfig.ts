/**
 * Central configuration for Classic Momo's Corner.
 * Update phone number, coordinates, Instagram URL, chef photo, menu prices,
 * or individual food images right here without editing UI components.
 */

export type MenuCategory = 'Veg Momos' | 'Paneer Momos' | 'Fries & Others';

export type MenuFilterCategory = 'All' | MenuCategory;

export type MenuBadge = 'Popular' | "Chef's Choice";

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  styleLabel?: string;
  badge?: MenuBadge;
  prices: string[];
  description: string;
  image: string;
  alt: string;
  imageCropClass?: string;
  isNew?: boolean;
}

export interface FeaturedDish {
  id: string;
  title: string;
  subtitle: string;
  categoryTarget: MenuFilterCategory;
  image: string;
  alt: string;
}

export interface StallConfig {
  name: string;
  tagline: string;
  businessType: string;
  heroSubtitle: string;
  /** DEMO / TEMPORARY phone number — replace with the stall owner's real number when ready. */
  phone: string;
  /** Formatted display version of the DEMO / TEMPORARY phone number above. */
  phoneDisplay: string;
  latitude: number;
  longitude: number;
  /** Leave empty ("") to hide the Instagram button until the real profile URL is configured. */
  instagramUrl: string;
  /** Temporary generic Indian street-food chef image — replace with the actual owner's photo later. */
  chefImage: string;
  chefImageAlt: string;
  heroImage: string;
  heroImageAlt: string;
}

/**
 * Centralized food photography paths.
 * Replace any individual URL/path below when real stall photographs are ready.
 */
export const menuImages = {
  vegSteam: '/src/assets/images/steamed_momos_platter_1796049287995.jpg',
  vegPeriPeri: '/src/assets/images/crispy_fried_momos_1796049288112.jpg',
  vegFried: '/src/assets/images/crispy_fried_momos_1796049288112.jpg',
  vegKurkure: '/src/assets/images/crispy_fried_momos_1796049288112.jpg',
  vegCheese: '/src/assets/images/gravy_cheese_momos_1796049293250.jpg',
  paneerSteam: '/src/assets/images/steamed_momos_platter_1796049287995.jpg',
  paneerFried: '/src/assets/images/crispy_fried_momos_1796049288112.jpg',
  paneerPeriPeri: '/src/assets/images/crispy_fried_momos_1796049288112.jpg',
  paneerKurkure: '/src/assets/images/crispy_fried_momos_1796049288112.jpg',
  paneerCheese: '/src/assets/images/gravy_cheese_momos_1796049293250.jpg',
  gravyMomo: '/src/assets/images/gravy_cheese_momos_1796049293250.jpg',
  frenchFries: '/src/assets/images/crispy_french_fries_1796049291274.jpg',
  periPeriFrenchFries: '/src/assets/images/crispy_french_fries_1796049291274.jpg',
  afghaniMomos: '/src/assets/images/afghani_creamy_momos_1796049290915.jpg',
} as const;

export const stallConfig: StallConfig = {
  name: "Classic Momo's Corner",
  tagline: 'Good Food Good Mood',
  businessType: 'Roadside Momo Stall',
  heroSubtitle: 'Fresh momos, loaded with flavour.',
  // DEMO / TEMPORARY PHONE NUMBER — update when the stall's real number is confirmed
  phone: '+919876543210',
  phoneDisplay: '+91 98765 43210',
  latitude: 19.3633585,
  longitude: 72.8595154,
  instagramUrl: '',
  // TEMPORARY GENERIC CHEF IMAGE — replace with the stall owner's real photograph later
  chefImage: '/src/assets/images/street_food_chef_portrait_1796049293406.jpg',
  chefImageAlt:
    "Indian street-food chef preparing hot steamed momos at a food stall — representative image for Classic Momo's Corner",
  heroImage: '/src/assets/images/steamed_momos_platter_1796049287995.jpg',
  heroImageAlt:
    "Hot steamed momos in a steamer basket with spicy red chutney and creamy dip at Classic Momo's Corner",
};

export const featuredDishes: FeaturedDish[] = [
  {
    id: 'featured-steam',
    title: 'Steam Momos',
    subtitle: 'Soft pleated dumplings served piping hot with spicy chutney',
    categoryTarget: 'Veg Momos',
    image: menuImages.vegSteam,
    alt: "Freshly steamed momos with chutney at Classic Momo's Corner",
  },
  {
    id: 'featured-fried',
    title: 'Fried Momos',
    subtitle: 'Golden crisp outer shell with savoury seasoned filling',
    categoryTarget: 'Paneer Momos',
    image: menuImages.vegFried,
    alt: "Golden crispy fried momos with spicy dip at Classic Momo's Corner",
  },
  {
    id: 'featured-afghani',
    title: 'Afghani Momos',
    subtitle: 'Velvety creamy malai coating finished with smoky flavour',
    categoryTarget: 'Fries & Others',
    image: menuImages.afghaniMomos,
    alt: "Creamy Afghani momos garnished with fresh herbs at Classic Momo's Corner",
  },
];

export const menuItems: MenuItem[] = [
  // VEG MOMOS
  {
    id: 'veg-steam',
    name: 'Veg Steam',
    category: 'Veg Momos',
    styleLabel: 'Steamed',
    badge: 'Popular',
    prices: ['₹60', '₹110'],
    description: 'Delicate hand-pleated veg dumplings steamed fresh and served hot with chutney.',
    image: menuImages.vegSteam,
    alt: "Fresh steamed veg momos at Classic Momo's Corner",
    imageCropClass: 'scale-100',
  },
  {
    id: 'veg-peri-peri',
    name: 'Veg Peri Peri',
    category: 'Veg Momos',
    styleLabel: 'Spicy Peri Peri',
    prices: ['₹70', '₹130'],
    description: 'Crisp veg momos tossed generously in bold, tangy peri-peri masala.',
    image: menuImages.vegPeriPeri,
    alt: "Spicy peri-peri seasoned veg momos at Classic Momo's Corner",
    imageCropClass: 'scale-[1.24] origin-bottom-right saturate-[1.22] contrast-[1.06]',
  },
  {
    id: 'veg-fried',
    name: 'Veg Fried',
    category: 'Veg Momos',
    styleLabel: 'Golden Fried',
    prices: ['₹130', '₹130'],
    description: 'Deep-fried golden veg momos with a crisp bite and savoury vegetable stuffing.',
    image: menuImages.vegFried,
    alt: "Crispy golden fried veg momos at Classic Momo's Corner",
    imageCropClass: 'scale-[1.18] origin-top-left brightness-[1.04] saturate-[0.9]',
  },
  {
    id: 'veg-kurkure',
    name: 'Veg Kurkure',
    category: 'Veg Momos',
    styleLabel: 'Extra Crunchy',
    prices: ['₹90', '₹170'],
    description: 'Extra-crunchy coated veg momos fried to a golden crackle.',
    image: menuImages.vegKurkure,
    alt: "Crunchy Veg Kurkure momos served with spicy red chutney at Classic Momo's Corner",
    imageCropClass: 'scale-[1.32] origin-bottom-left contrast-[1.08] saturate-[1.08]',
  },
  {
    id: 'veg-cheese',
    name: 'Veg Cheese',
    category: 'Veg Momos',
    styleLabel: 'Melted Cheese',
    prices: ['₹90', '₹170'],
    description: 'Warm veg momos packed with rich melted cheese in every bite.',
    image: menuImages.vegCheese,
    alt: "Cheesy veg momos with melted cheese topping at Classic Momo's Corner",
    imageCropClass: 'scale-[1.24] origin-bottom-left brightness-[1.05]',
  },

  // PANEER MOMOS
  {
    id: 'paneer-steam',
    name: 'Paneer Steam',
    category: 'Paneer Momos',
    styleLabel: 'Steamed',
    prices: ['₹70', '₹120'],
    description: 'Soft steamed dumplings filled with spiced crumbled paneer and fresh herbs.',
    image: menuImages.paneerSteam,
    alt: "Steamed paneer momos served hot with dips at Classic Momo's Corner",
    imageCropClass: 'scale-[1.28] origin-center contrast-[1.04]',
  },
  {
    id: 'paneer-fried',
    name: 'Paneer Fried',
    category: 'Paneer Momos',
    styleLabel: 'Golden Fried',
    prices: ['₹80', '₹150'],
    description: 'Crispy fried paneer momos with a golden crust and rich paneer stuffing.',
    image: menuImages.paneerFried,
    alt: "Golden fried paneer momos at Classic Momo's Corner",
    imageCropClass: 'scale-100 brightness-[1.03] saturate-[0.92]',
  },
  {
    id: 'paneer-peri-peri',
    name: 'Paneer Peri Peri',
    category: 'Paneer Momos',
    styleLabel: 'Spicy Peri Peri',
    prices: ['₹80', '₹150'],
    description: 'Flavourful paneer momos dusted with zesty, fiery peri-peri seasoning.',
    image: menuImages.paneerPeriPeri,
    alt: "Zesty Paneer Peri Peri momos at Classic Momo's Corner",
    imageCropClass: 'scale-[1.34] origin-bottom saturate-[1.24] contrast-[1.06]',
  },
  {
    id: 'paneer-kurkure',
    name: 'Paneer Kurkure',
    category: 'Paneer Momos',
    styleLabel: 'Extra Crunchy',
    badge: 'Popular',
    prices: ['₹100', '₹190'],
    description: 'Crunchy kurkure-crusted paneer momos with tender spiced cottage cheese inside.',
    image: menuImages.paneerKurkure,
    alt: "Crunchy Paneer Kurkure momos at Classic Momo's Corner",
    imageCropClass: 'scale-[1.28] origin-top-right contrast-[1.08] brightness-[0.98]',
  },
  {
    id: 'paneer-cheese',
    name: 'Paneer Cheese',
    category: 'Paneer Momos',
    styleLabel: 'Melted Cheese',
    prices: ['₹100', '₹190'],
    description: 'Rich paneer filling combined with creamy melted cheese for an indulgent plate.',
    image: menuImages.paneerCheese,
    alt: "Rich Paneer Cheese momos with melted cheese at Classic Momo's Corner",
    imageCropClass: 'scale-[1.28] origin-top-right brightness-[1.04]',
  },

  // OTHER ITEMS
  {
    id: 'gravy-momo',
    name: 'Gravy Momo',
    category: 'Fries & Others',
    styleLabel: 'Rich Gravy',
    badge: "Chef's Choice",
    prices: ['₹90', '₹170'],
    description: 'Juicy momos simmered in a rich, glossy spiced gravy topped with fresh herbs.',
    image: menuImages.gravyMomo,
    alt: "Momos coated in rich spiced gravy at Classic Momo's Corner",
    imageCropClass: 'scale-100 saturate-[1.12] contrast-[1.04]',
  },
  {
    id: 'french-fries',
    name: 'French Fries',
    category: 'Fries & Others',
    styleLabel: 'Classic Salted',
    prices: ['₹80', '₹130'],
    description: 'Crisp golden salted French fries served hot with creamy dip.',
    image: menuImages.frenchFries,
    alt: "Crispy golden French fries with dip at Classic Momo's Corner",
    imageCropClass: 'scale-[1.22] origin-top-left saturate-[0.82] brightness-[1.08]',
  },
  {
    id: 'peri-peri-french-fries',
    name: 'Peri Peri French Fries',
    category: 'Fries & Others',
    styleLabel: 'Spicy Peri Peri',
    prices: ['₹80', '₹130'],
    description: 'Hot golden fries coated in bold, smoky peri-peri spice mix.',
    image: menuImages.periPeriFrenchFries,
    alt: "Spicy Peri Peri French fries with creamy dip at Classic Momo's Corner",
    imageCropClass: 'scale-100 saturate-[1.2] contrast-[1.06]',
  },
  {
    id: 'afghani-momos',
    name: 'Afghani Momos',
    category: 'Fries & Others',
    styleLabel: 'Creamy Malai',
    badge: "Chef's Choice",
    prices: ['₹100'],
    description: 'Creamy, rich Afghani-style momos finished in velvety malai sauce with herbs.',
    image: menuImages.afghaniMomos,
    alt: "Creamy Afghani momos in white malai sauce at Classic Momo's Corner",
    imageCropClass: 'scale-100',
    isNew: true,
  },
];
