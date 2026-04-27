import type { Request, Response } from 'express';
import { asyncHandler } from '../utils/async-handler';
import { getRequestLanguage, translatedField } from '../utils/translations';

const slides = [
  {
    id: 1,
    title: 'Marrakech Escapes',
    subtitle: 'Markets, riads, and sunsets stitched into one trip.',
    badge: 'TRENDING',
    translations: {
      fr: { title: 'Escapades a Marrakech', subtitle: 'Souks, riads et couchers de soleil en un seul voyage.', badge: 'TENDANCE' },
      es: { title: 'Escapadas a Marrakech', subtitle: 'Mercados, riads y atardeceres en un solo viaje.', badge: 'TENDENCIA' },
      ar: { title: 'رحلات مراكش', subtitle: 'أسواق ورياضات وغروب شمس في رحلة واحدة.', badge: 'رائج' },
    },
    image_url: 'https://images.unsplash.com/photo-1597211684565-dca64d17b9ca?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 2,
    title: 'Blue City Calm',
    subtitle: 'Chefchaouen hideaways with artisan-led walks.',
    badge: 'CULTURAL',
    translations: {
      fr: { title: 'Calme de la ville bleue', subtitle: 'Refuges a Chefchaouen avec balades artisanales.', badge: 'CULTUREL' },
      es: { title: 'Calma de la ciudad azul', subtitle: 'Escapadas en Chefchaouen con paseos artesanales.', badge: 'CULTURAL' },
      ar: { title: 'هدوء المدينة الزرقاء', subtitle: 'مخابئ شفشاون مع جولات يقودها الحرفيون.', badge: 'ثقافي' },
    },
    image_url: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 3,
    title: 'Desert Nights',
    subtitle: 'Private camps and stargazing beyond the city lights.',
    badge: 'POPULAR',
    translations: {
      fr: { title: 'Nuits du desert', subtitle: 'Camps prives et ciel etoile loin des lumieres.', badge: 'POPULAIRE' },
      es: { title: 'Noches del desierto', subtitle: 'Campamentos privados y estrellas lejos de la ciudad.', badge: 'POPULAR' },
      ar: { title: 'ليالي الصحراء', subtitle: 'مخيمات خاصة ومشاهدة النجوم بعيدا عن أضواء المدينة.', badge: 'شائع' },
    },
    image_url: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
  },
];

const services = [
  { id: 1, icon: 'explore', color: '#F97316', bg: '#FFF7ED', label: 'Experiences', translations: { fr: { label: 'Experiences' }, es: { label: 'Experiencias' }, ar: { label: 'التجارب' } }, type: 'material', link: '/(tabs)/AllFeatured' },
  { id: 2, icon: 'people', color: '#0F3D5E', bg: '#EFF6FF', label: 'Guides', translations: { fr: { label: 'Guides' }, es: { label: 'Guias' }, ar: { label: 'المرشدون' } }, type: 'material', link: '/Guides' },
  { id: 3, icon: 'business', color: '#16A34A', bg: '#F0FDF4', label: 'Agencies', translations: { fr: { label: 'Agences' }, es: { label: 'Agencias' }, ar: { label: 'الوكالات' } }, type: 'material', link: '/Agencies' },
  { id: 4, icon: 'favorite', color: '#DC2626', bg: '#FEF2F2', label: 'Wishlist', translations: { fr: { label: 'Favoris' }, es: { label: 'Favoritos' }, ar: { label: 'المفضلة' } }, type: 'material', link: '/Love' },
];

export const getHomeSlides = asyncHandler(async (req: Request, res: Response) => {
  const lang = getRequestLanguage(req.query.lang);

  res.json({
    data: slides.map((slide) => ({
      ...slide,
      title: translatedField(slide.translations, lang, 'title', slide.title),
      subtitle: translatedField(slide.translations, lang, 'subtitle', slide.subtitle),
      badge: translatedField(slide.translations, lang, 'badge', slide.badge),
    })),
  });
});

export const getHomeServices = asyncHandler(async (req: Request, res: Response) => {
  const lang = getRequestLanguage(req.query.lang);

  res.json({
    data: services.map((service) => ({
      ...service,
      label: translatedField(service.translations, lang, 'label', service.label),
    })),
  });
});
