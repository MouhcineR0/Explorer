import { Href } from 'expo-router';
import { FeaturedExperience } from './featuredExperiences';

export type HomeSlide = {
  destination?: 'chefchaouen' | 'marrakech' | 'merzouga';
  id: number;
  title: string;
  subtitle: string;
  badge: string;
  image: string;
};

export type HomeService = {
  id: number;
  icon: string;
  color: string;
  bg: string;
  label: string;
  type: 'material' | 'ionicon';
  link: Href;
};

export type HomeGuideHighlight = {
  id: string | null;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  statusLabel: string;
  badgeLabel: string;
};

export const fallbackSlides: HomeSlide[] = [
  {
    id: 1,
    title: 'Marrakech',
    destination: 'marrakech',
    subtitle: 'The Red City awaits you',
    badge: 'TOP DESTINATION',
    image: 'https://images.unsplash.com/photo-1597211684565-dca64d443de0',
  },
  {
    id: 2,
    title: 'Sahara Desert',
    destination: 'merzouga',
    subtitle: 'Endless dunes and sunsets',
    badge: 'ADVENTURE',
    image: 'https://images.unsplash.com/photo-1573778824146-8d5b17c47f14',
  },
  {
    id: 3,
    title: 'Chefchaouen',
    destination: 'chefchaouen',
    subtitle: 'The Blue Pearl of Morocco',
    badge: 'CITY BREAK',
    image: 'https://images.unsplash.com/photo-1518546305927-5a555bb7020d',
  },
];

export const fallbackServices: HomeService[] = [
  { id: 1, icon: 'explore', color: '#B65316', bg: '#FFF1DF', label: 'Experiences', type: 'material', link: '/AllFeatured' },
  { id: 2, icon: 'people', color: '#0F3D5E', bg: '#E7F0F5', label: 'Guides', type: 'material', link: '/Guides' },
  { id: 3, icon: 'business', color: '#187950', bg: '#E6F2E9', label: 'Agencies', type: 'material', link: '/Agencies' },
  { id: 4, icon: 'favorite', color: '#AF4654', bg: '#F9EBEE', label: 'Wishlist', type: 'material', link: '/Love' },
];

export const fallbackGuideHighlight: HomeGuideHighlight = {
  id: null,
  name: 'Youssef El Idrissi',
  subtitle: 'Experience Authenticity.',
  description: "Connect with passionate locals for tours you won't find in books.",
  image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e',
  statusLabel: 'LIVE GUIDES',
  badgeLabel: 'Top Rated',
};

export const normalizeFeaturedExperiences = (items: any[]): FeaturedExperience[] => {
  return items.map((item, index) => ({
    id: String(item?.id ?? `featured-${index + 1000}`),
    title: String(item?.title ?? 'Featured Stay'),
    category: String(item?.category ?? 'POPULAR'),
    description: String(item?.description ?? 'Discover one of Morocco\'s standout stays.'),
    price: Number(item?.price_per_night ?? item?.price ?? 100),
    location: String(item?.location ?? 'Morocco'),
    image: String(item?.image_url ?? item?.image ?? 'https://images.unsplash.com/photo-1505691938895-1758d7feb511'),
    color: String(item?.color ?? '#ff7a00'),
  }));
};
