export type FeaturedExperience = {
  id: string;
  title: string;
  category: string;
  description: string;
  price: number;
  location: string;
  image: string;
  color: string;
};

export const featuredExperiences: FeaturedExperience[] = [
  {
    id: '11111111-1111-1111-1111-111111111111',
    title: 'Desert Glamping',
    category: 'POPULAR',
    description: 'Sleep under a canopy of stars in the luxury dunes of Agafay.',
    price: 120,
    location: 'Agafay Desert, Morocco',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee',
    color: '#ff7a00',
  },
  {
    id: '22222222-2222-2222-2222-222222222222',
    title: 'Mountain Cabin',
    category: 'ECO-LIVING',
    description: 'Cozy wooden cabin surrounded by pine forests and mountain air.',
    price: 90,
    location: 'Ifrane, Morocco',
    image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511',
    color: 'green',
  },
  {
    id: '33333333-3333-3333-3333-333333333334',
    title: 'Beach Hut',
    category: 'TRENDING',
    description: 'Minimalist beach hut with a stunning ocean sunrise view.',
    price: 75,
    location: 'Essaouira, Morocco',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e',
    color: 'red',
  },
  {
    id: '44444444-4444-4444-4444-444444444445',
    title: 'Forest Dome',
    category: 'NATURE',
    description: 'Transparent dome inside a peaceful green forest retreat.',
    price: 140,
    location: 'Chefchaouen, Morocco',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470',
    color: 'green',
  },
  {
    id: '55555555-5555-5555-5555-555555555556',
    title: 'Coastal Villa',
    category: 'LUXURY',
    description: 'Stunning villa with panoramic views of the Atlantic Ocean.',
    price: 200,
    location: 'Agadir, Morocco',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945',
    color: '#ff7a00',
  },
  {
    id: '66666666-6666-6666-6666-666666666667',
    title: 'Riad Experience',
    category: 'CULTURAL',
    description: 'Traditional Moroccan riad in the heart of the medina.',
    price: 110,
    location: 'Fes, Morocco',
    image: 'https://images.unsplash.com/photo-1549294413-26f195200c16',
    color: '#8b5cf6',
  },
  {
    id: '77777777-7777-7777-7777-777777777777',
    title: 'Nomad Camp',
    category: 'ADVENTURE',
    description: 'Authentic Berber tent camp deep in the Sahara.',
    price: 95,
    location: 'Merzouga, Morocco',
    image: 'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a',
    color: '#f59e0b',
  },
  {
    id: '88888888-8888-8888-8888-888888888888',
    title: 'Atlas Retreat',
    category: 'WELLNESS',
    description: 'Peaceful mountain retreat with spa and yoga facilities.',
    price: 160,
    location: 'Atlas Mountains, Morocco',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4',
    color: '#06b6d4',
  },
];
