export type Stay = {
  id: string;
  title: string;
  category: string;
  location: string;
  description: string;
  nightlyRatePerGuest: number;
  image: string;
  imageAlt: string;
};

export const SAMPLE_ITINERARY = {
  label: '12–13 June 2027',
  nights: 1,
  guests: 2,
} as const;

export const stays: Stay[] = [
  {
    id: '11111111-1111-1111-1111-111111111111',
    title: 'Desert Glamping',
    category: 'Popular',
    location: 'Agafay Desert, Morocco',
    description: 'Sleep under a canopy of stars in the luxury dunes of Agafay.',
    nightlyRatePerGuest: 120,
    image: '/images/desert.jpg',
    imageAlt: 'A camel caravan crossing golden sand dunes',
  },
  {
    id: '44444444-4444-4444-4444-444444444445',
    title: 'Forest Dome',
    category: 'Nature',
    location: 'Chefchaouen, Morocco',
    description: 'A transparent dome inside a peaceful green forest retreat near the blue city.',
    nightlyRatePerGuest: 140,
    image: '/images/dome.jpg',
    imageAlt: 'A warmly lit dome among cedar trees',
  },
];

export const findStay = (id: string | null) => stays.find((stay) => stay.id === id) ?? null;
