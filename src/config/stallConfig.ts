/**
 * Central configuration for Classic Momo's Corner.
 * Update phone number, chef details, coordinates, Instagram URL, menu prices,
 * or individual food images right here without editing UI components.
 */

export type MenuCategory = 'Veg Momos' | 'Paneer Momos' | 'Special Momos' | 'Burger';

export type MenuFilterCategory = 'All' | MenuCategory;

export type MenuBadge = 'Popular' | "Chef's Choice";

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  styleLabel?: string;
  badge?: MenuBadge;
  prices: string[];
  portionLabels?: [string, string];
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
  /** Placeholder contact number — replace when the stall's live number is ready. */
  phone: string;
  /** Display version of the contact number. */
  phoneDisplay: string;
  /** Set to true once a real callable phone number is configured to re-enable Call buttons. */
  callEnabled: boolean;
  latitude: number;
  longitude: number;
  /** Leave empty ("") to hide the Instagram button until the real profile URL is configured. */
  instagramUrl: string;
  chefName: string;
  /** Representative female street-food chef image — replace with the owner's actual photo later. */
  chefImage: string;
  chefImageAlt: string;
  heroImage: string;
  heroImageAlt: string;
}

const MOMO_PORTIONS: [string, string] = ['Half (6)', 'Full (12)'];

/**
 * Centralized food photography paths.
 * Replace any individual URL/path below when real stall photographs are ready.
 */
export const menuImages = {
  vegSteam: '/src/assets/images/steamed_momos_platter_1796049287995.jpg',
  vegFried: '/src/assets/images/crispy_fried_momos_1796049288112.jpg',
  vegKurkure: '/src/assets/images/crispy_fried_momos_1796049288112.jpg',
  vegCheese: '/src/assets/images/gravy_cheese_momos_1796049293250.jpg',
  paneerSteam: '/src/assets/images/steamed_momos_platter_1796049287995.jpg',
  paneerFried: '/src/assets/images/crispy_fried_momos_1796049288112.jpg',
  paneerPeriPeri: '/src/assets/images/crispy_fried_momos_1796049288112.jpg',
  paneerKurkure: '/src/assets/images/crispy_fried_momos_1796049288112.jpg',
  paneerCheese: '/src/assets/images/gravy_cheese_momos_1796049293250.jpg',
  afghaniMomo: '/src/assets/images/afghani_creamy_momos_1796049290915.jpg',
  gravyMomo: '/src/assets/images/gravy_cheese_momos_1796049293250.jpg',
  burger: '/src/assets/images/crispy_cheese_burger_1796115916040.jpg',
  cheeseBurger: '/src/assets/images/crispy_cheese_burger_1796115916040.jpg',
  periPeriCheeseBurger: '/src/assets/images/crispy_cheese_burger_1796115916040.jpg',
} as const;

export const stallConfig: StallConfig = {
  name: "Classic Momo's Corner",
  tagline: 'Good Food Good Mood',
  businessType: 'Roadside Momo Stall',
  heroSubtitle: 'Fresh momos, loaded with flavour.',
  // Placeholder number — calling is disabled until a real stall number is added
  phone: '1234567890',
  phoneDisplay: '1234567890',
  callEnabled: false,
  latitude: 19.3633585,
  longitude: 72.8595154,
  instagramUrl: '',
  chefName: 'Pooja Jha',
  // Representative Indian female street-food chef image — replace with real photo later
  chefImage: '/src/assets/images/female_chef_pooja_portrait_1796115916163.jpg',
  chefImageAlt:
    "Indian female street-food chef preparing hot steamed momos — representative image for Pooja Jha at Classic Momo's Corner",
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
    title: 'Afghani Momo',
    subtitle: 'Velvety creamy malai coating finished with smoky flavour',
    categoryTarget: 'Special Momos',
    image: menuImages.afghaniMomo,
    alt: "Creamy Afghani momos garnished with fresh herbs at Classic Momo's Corner",
  },
];

export const menuItems: MenuItem[] = [
  // VEG MOMOS (Half 6 / Full 12)
  {
    id: 'veg-steam',
    name: 'Veg Steam',
    category: 'Veg Momos',
    styleLabel: 'Steamed',
    badge: 'Popular',
    prices: ['₹60', '₹110'],
    portionLabels: MOMO_PORTIONS,
    description: 'Delicate hand-pleated veg dumplings steamed fresh and served hot with chutney.',
    image: menuImages.vegSteam,
    alt: "Fresh steamed veg momos at Classic Momo's Corner",
    imageCropClass: 'scale-100',
  },
  {
    id: 'veg-fried',
    name: 'Veg Fried',
    category: 'Veg Momos',
    styleLabel: 'Golden Fried',
    prices: ['₹70', '₹130'],
    portionLabels: MOMO_PORTIONS,
    description: 'Deep-fried golden veg momos with a crisp bite and savoury vegetable stuffing.',
    image: menuImages.vegFried,
    alt: "Crispy golden fried veg momos at Classic Momo's Corner",
    imageCropClass: 'scale-[1.18] origin-top-left brightness-[1.04] saturate-[0.92]',
  },
  {
    id: 'veg-kurkure',
    name: 'Veg Kurkure',
    category: 'Veg Momos',
    styleLabel: 'Extra Crunchy',
    prices: ['₹90', '₹170'],
    portionLabels: MOMO_PORTIONS,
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
    portionLabels: MOMO_PORTIONS,
    description: 'Warm veg momos packed with rich melted cheese in every bite.',
    image: menuImages.vegCheese,
    alt: "Cheesy veg momos with melted cheese topping at Classic Momo's Corner",
    imageCropClass: 'scale-[1.24] origin-bottom-left brightness-[1.05]',
  },

  // PANEER MOMOS (Half 6 / Full 12)
  {
    id: 'paneer-steam',
    name: 'Paneer Steam',
    category: 'Paneer Momos',
    styleLabel: 'Steamed',
    prices: ['₹70', '₹120'],
    portionLabels: MOMO_PORTIONS,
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
    portionLabels: MOMO_PORTIONS,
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
    portionLabels: MOMO_PORTIONS,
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
    portionLabels: MOMO_PORTIONS,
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
    portionLabels: MOMO_PORTIONS,
    description: 'Rich paneer filling combined with creamy melted cheese for an indulgent plate.',
    image: menuImages.paneerCheese,
    alt: "Rich Paneer Cheese momos with melted cheese at Classic Momo's Corner",
    imageCropClass: 'scale-[1.28] origin-top-right brightness-[1.04]',
  },

  // SPECIAL MOMOS (Half 6 / Full 12)
  {
    id: 'afghani-momo',
    name: 'Afghani Momo',
    category: 'Special Momos',
    styleLabel: 'Creamy Malai',
    badge: "Chef's Choice",
    prices: ['₹110', '₹200'],
    portionLabels: MOMO_PORTIONS,
    description: 'Creamy, rich Afghani-style momos finished in velvety malai sauce with herbs.',
    image: menuImages.afghaniMomo,
    alt: "Creamy Afghani momos in white malai sauce at Classic Momo's Corner",
    imageCropClass: 'scale-100',
    isNew: true,
  },
  {
    id: 'gravy-momo',
    name: 'Gravy Momo',
    category: 'Special Momos',
    styleLabel: 'Rich Gravy',
    badge: "Chef's Choice",
    prices: ['₹100', '₹190'],
    portionLabels: MOMO_PORTIONS,
    description: 'Juicy momos simmered in a rich, glossy spiced gravy topped with fresh herbs.',
    image: menuImages.gravyMomo,
    alt: "Momos coated in rich spiced gravy at Classic Momo's Corner",
    imageCropClass: 'scale-100 saturate-[1.12] contrast-[1.04]',
  },

  // BURGER
  {
    id: 'burger',
    name: 'Burger',
    category: 'Burger',
    styleLabel: 'Classic Veg',
    prices: ['₹69'],
    description: 'Toasted sesame bun stacked with a crisp golden veggie patty, fresh lettuce, tomato, and house sauce.',
    image: menuImages.burger,
    alt: "Freshly toasted classic veg burger at Classic Momo's Corner",
    imageCropClass: 'scale-[1.16] origin-top brightness-[1.02] saturate-[0.9]',
  },
  {
    id: 'cheese-burger',
    name: 'Cheese Burger',
    category: 'Burger',
    styleLabel: 'Loaded Cheese',
    prices: ['₹110'],
    description: 'Crispy spiced veggie patty topped with a rich melted cheese slice and crunchy garden veggies.',
    image: menuImages.cheeseBurger,
    alt: "Melted cheese veg burger on a sesame bun at Classic Momo's Corner",
    imageCropClass: 'scale-100',
  },
  {
    id: 'peri-peri-cheese-burger',
    name: 'Peri Peri Cheese Burger',
    category: 'Burger',
    styleLabel: 'Spicy Peri Peri',
    prices: ['₹120'],
    description: 'Loaded cheese burger elevated with bold, smoky peri-peri spice and creamy zesty dressing.',
    image: menuImages.periPeriCheeseBurger,
    alt: "Spicy Peri Peri Cheese Burger at Classic Momo's Corner",
    imageCropClass: 'scale-[1.26] origin-bottom saturate-[1.2] contrast-[1.06]',
  },
];
