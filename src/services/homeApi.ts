import { featuredExperiences } from '../data/featuredExperiences';
import {
    fallbackGuideHighlight,
    fallbackServices,
    fallbackSlides,
    HomeGuideHighlight,
    HomeService,
    HomeSlide,
    normalizeFeaturedExperiences,
} from '../data/homeContent';
import { logAndUseFallback } from '../utils/errorHandling';
import { fetchWithRetry } from './api';

type HomePayload = {
  slides: HomeSlide[];
  services: HomeService[];
  guideHighlight: HomeGuideHighlight;
  featured: typeof featuredExperiences;
};

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL;

const requestJson = async (path: string, lang = 'en') => {
  if (!API_BASE_URL) {
    throw new Error('EXPO_PUBLIC_API_URL is not configured.');
  }

  const separator = path.includes('?') ? '&' : '?';
  const response = await fetchWithRetry(`${API_BASE_URL}${path}${separator}lang=${lang}`);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json();
};

const normalizeSlides = (items: any[]): HomeSlide[] => {
  if (!Array.isArray(items) || items.length === 0) {
    return fallbackSlides;
  }

  return items.map((item, index) => ({
    destination: ({ 1: 'marrakech', 2: 'chefchaouen', 3: 'merzouga' } as const)[Number(item?.id) as 1 | 2 | 3],
    id: Number(item?.id) || index + 1,
    title: String(item?.title ?? `Destination ${index + 1}`),
    subtitle: String(item?.subtitle ?? 'Discover Morocco in a new way'),
    badge: String(item?.badge ?? 'FEATURED'),
    image: String(item?.image_url ?? item?.image ?? fallbackSlides[index % fallbackSlides.length].image),
  }));
};

const normalizeServices = (items: any[]): HomeService[] => {
  if (!Array.isArray(items) || items.length === 0) {
    return fallbackServices;
  }

  return items.map((item, index) => ({
    id: Number(item?.id) || index + 1,
    icon: String(item?.icon ?? fallbackServices[index % fallbackServices.length].icon),
    color: String(item?.color ?? fallbackServices[index % fallbackServices.length].color),
    bg: String(item?.bg ?? fallbackServices[index % fallbackServices.length].bg),
    label: String(item?.label ?? fallbackServices[index % fallbackServices.length].label),
    type: item?.type === 'ionicon' ? 'ionicon' : 'material',
    link: (item?.link ?? '/Agencies') as any,
  }));
};

const normalizeGuide = (items: any[]): HomeGuideHighlight => {
  if (!Array.isArray(items) || items.length === 0) {
    return fallbackGuideHighlight;
  }

  const topGuide = items[0];
  return {
    id: typeof topGuide?.id === 'string' ? topGuide.id : null,
    name: String(topGuide?.name ?? fallbackGuideHighlight.name),
    subtitle: 'Experience Authenticity.',
    description: String(topGuide?.bio ?? fallbackGuideHighlight.description),
    image: String(topGuide?.avatar_url ?? topGuide?.image ?? fallbackGuideHighlight.image),
    statusLabel: 'LIVE GUIDES',
    badgeLabel: `Top ${Number(topGuide?.rating_avg ?? topGuide?.rating ?? 5).toFixed(1)}`,
  };
};

export const fetchServices = async (lang: string) => {
  const response = await requestJson('/api/v1/home/services', lang);
  return normalizeServices(response?.data ?? response);
};

export const fetchHomePayload = async (lang = 'en'): Promise<HomePayload> => {
  if (!API_BASE_URL) {
    return {
      slides: fallbackSlides,
      services: fallbackServices,
      guideHighlight: fallbackGuideHighlight,
      featured: featuredExperiences,
    };
  }

  try {
    const [slidesRes, servicesRes, guidesRes, featuredRes] = await Promise.all([
      requestJson('/api/v1/home/slides', lang),
      requestJson('/api/v1/home/services', lang),
      requestJson('/api/v1/guides?limit=1&sort=rating_desc', lang),
      requestJson('/api/v1/experiences?featured=true&limit=8', lang),
    ]);

    return {
      slides: normalizeSlides(slidesRes?.data ?? slidesRes),
      services: normalizeServices(servicesRes?.data ?? servicesRes),
      guideHighlight: normalizeGuide(guidesRes?.data ?? guidesRes),
      featured: normalizeFeaturedExperiences(featuredRes?.data ?? featuredRes),
    };
  } catch (error) {
    return logAndUseFallback(error, { area: 'homeApi', action: 'fetchHomePayload' }, {
      slides: fallbackSlides,
      services: fallbackServices,
      guideHighlight: fallbackGuideHighlight,
      featured: featuredExperiences,
    });
  }
};
