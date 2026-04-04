import type { Request, Response } from 'express';
import { asyncHandler } from '../utils/async-handler';

const slides = [
  {
    id: 1,
    title: 'Marrakech Escapes',
    subtitle: 'Markets, riads, and sunsets stitched into one trip.',
    badge: 'TRENDING',
    image_url: 'https://images.unsplash.com/photo-1597211684565-dca64d17b9ca?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 2,
    title: 'Blue City Calm',
    subtitle: 'Chefchaouen hideaways with artisan-led walks.',
    badge: 'CULTURAL',
    image_url: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 3,
    title: 'Desert Nights',
    subtitle: 'Private camps and stargazing beyond the city lights.',
    badge: 'POPULAR',
    image_url: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
  },
];

const services = [
  { id: 1, icon: 'explore', color: '#F97316', bg: '#FFF7ED', label: 'Experiences', type: 'material', link: '/(tabs)/AllFeatured' },
  { id: 2, icon: 'people', color: '#0F3D5E', bg: '#EFF6FF', label: 'Guides', type: 'material', link: '/Guides' },
  { id: 3, icon: 'business', color: '#16A34A', bg: '#F0FDF4', label: 'Agencies', type: 'material', link: '/Agencies' },
  { id: 4, icon: 'favorite', color: '#DC2626', bg: '#FEF2F2', label: 'Wishlist', type: 'material', link: '/Love' },
];

export const getHomeSlides = asyncHandler(async (_req: Request, res: Response) => {
  res.json({ data: slides });
});

export const getHomeServices = asyncHandler(async (_req: Request, res: Response) => {
  res.json({ data: services });
});
