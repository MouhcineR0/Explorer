export type ScreenVariant = 'home' | 'search' | 'guide' | 'experience' | 'wishlist' | 'orders';

export type ScreenEntry = {
  id: ScreenVariant;
  title: string;
  assetPath: string | null;
  alt: string;
  caption: string;
  sourceType: 'capture' | 'illustration';
};

// Replace null with /screens/<file>.webp after adding real app captures.
export const screens: ScreenEntry[] = [
  {
    id: 'home',
    title: 'Home',
    assetPath: null,
    alt: 'Explorer home with a destination slider, service shortcuts, and featured stays',
    caption: 'Start with a place that catches your eye.',
    sourceType: 'illustration',
  },
  {
    id: 'search',
    title: 'Search',
    assetPath: null,
    alt: 'Explorer search with filters and a list of experiences',
    caption: 'Narrow the list before opening a stay.',
    sourceType: 'illustration',
  },
  {
    id: 'guide',
    title: 'Guide Details',
    assetPath: null,
    alt: 'Local guide profile with city, languages, and specialties',
    caption: 'Choose a guide who speaks your language.',
    sourceType: 'illustration',
  },
  {
    id: 'experience',
    title: 'Experience Details',
    assetPath: null,
    alt: 'Experience details with a description and booking action',
    caption: 'See the details before you book.',
    sourceType: 'illustration',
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
