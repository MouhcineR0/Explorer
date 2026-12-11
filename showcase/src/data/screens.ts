export type ScreenVariant = 'home' | 'featured' | 'search' | 'guide' | 'experience' | 'wishlist' | 'orders';

export type ScreenEntry = {
  id: ScreenVariant;
  title: string;
  assetPath: string | null;
  alt: string;
  caption: string;
  sourceType: 'capture' | 'illustration';
};

// Replace null with /screens/<file>.png after adding real app captures.
export const screens: ScreenEntry[] = [
  {
    id: 'home',
    title: 'Home',
    assetPath: '/screens/home.png',
    alt: 'Explorer home showing a Chefchaouen destination card, search, trip essentials, and a local guide',
    caption: 'Start with a place that catches your eye.',
    sourceType: 'capture',
  },
  {
    id: 'featured',
    title: 'Featured Stays',
    assetPath: '/screens/home2.png',
    alt: 'Explorer featured experiences with an Atlas Retreat card and wishlist controls',
    caption: 'Keep the experiences you love close.',
    sourceType: 'capture',
  },
  {
    id: 'search',
    title: 'Search',
    assetPath: '/screens/filter.png',
    alt: 'Explorer Search and Filters sheet with category, location, and price controls',
    caption: 'Narrow the list before opening a stay.',
    sourceType: 'capture',
  },
  {
    id: 'guide',
    title: 'Guide Discovery',
    assetPath: '/screens/guide-order.png',
    alt: 'Explorer guide discovery with interest, language, city, and gender filters',
    caption: 'Find a guide who matches your trip.',
    sourceType: 'capture',
  },
  {
    id: 'experience',
    title: 'Experience Details',
    assetPath: '/screens/experience.png',
    alt: 'Forest Dome experience details with inclusions, nightly price, and booking action',
    caption: 'See the details before you book.',
    sourceType: 'capture',
  },
  {
    id: 'wishlist',
    title: 'Wishlist',
    assetPath: null,
    alt: 'Wishlist containing a saved travel experience',
    caption: 'Return to the stays you saved.',
    sourceType: 'illustration',
  },
  {
    id: 'orders',
    title: 'Orders',
    assetPath: null,
    alt: 'Orders screen with a pending experience booking',
    caption: 'Check the status of your booking.',
    sourceType: 'illustration',
  },
];
