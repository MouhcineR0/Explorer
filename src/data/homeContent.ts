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
  id: number;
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
  { id: 1, icon: 'sim-card', color: '#2563EB', bg: 'bg-blue-100', label: 'SIM', type: 'material', link: '/Agencies' },
  { id: 2, icon: 'cash', color: '#D97706', bg: 'bg-amber-100', label: 'Cash', type: 'ionicon', link: '/Agencies' },
  { id: 3, icon: 'bed', color: '#059669', bg: 'bg-emerald-100', label: 'Stays', type: 'material', link: '/Agencies' },
  { id: 4, icon: 'directions-car', color: '#E11D48', bg: 'bg-rose-100', label: 'Ride', type: 'material', link: '/Agencies' },
];

export const fallbackGuideHighlight: HomeGuideHighlight = {
  id: 1,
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
