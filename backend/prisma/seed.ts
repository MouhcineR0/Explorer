import bcrypt from 'bcryptjs';
import { BookingStatus, BookingType, PrismaClient, UserRole } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('Password123!', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@explorer.ma' },
    update: {},
    create: {
      firstname: 'Admin',
      lastname: 'Explorer',
      email: 'admin@explorer.ma',
      passwordHash,
      role: UserRole.ADMIN,
    },
  });

  const client = await prisma.user.upsert({
    where: { email: 'rachid@example.com' },
    update: {},
    create: {
      firstname: 'Rachid',
      lastname: 'Explorer',
      email: 'rachid@example.com',
      passwordHash,
      role: UserRole.CLIENT,
    },
  });

  const guideUser = await prisma.user.upsert({
    where: { email: 'guide@explorer.ma' },
    update: {},
    create: {
      firstname: 'Youssef',
      lastname: 'El Idrissi',
      email: 'guide@explorer.ma',
      passwordHash,
      role: UserRole.GUIDE,
      avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    },
  });

  const guide = await prisma.guide.upsert({
    where: { userId: guideUser.id },
    update: {},
    create: {
      userId: guideUser.id,
      bio: 'Licensed local guide for medinas, desert circuits, and artisan routes.',
      translations: {
        fr: { bio: 'Guide local agree pour les medinas, circuits desert et routes artisanales.', city: 'Marrakech' },
        es: { bio: 'Guia local autorizado para medinas, rutas del desierto y artesania.', city: 'Marrakech' },
        ar: { bio: 'مرشد محلي مرخص للمدن العتيقة ورحلات الصحراء ومسارات الحرفيين.', city: 'مراكش' },
      },
      city: 'Marrakech',
      languages: ['English', 'French', 'Arabic'],
      specialties: ['History', 'Architecture', 'Food Tours'],
      ratingAvg: 4.9,
      reviewsCount: 132,
      hourlyRate: 25,
      isAvailable: true,
    },
  });

  const secondGuide = await prisma.guide.upsert({
    where: { id: '66666666-6666-6666-6666-666666666666' },
    update: {},
    create: {
      id: '66666666-6666-6666-6666-666666666666',
      bio: 'Chefchaouen specialist focused on food walks, hidden viewpoints, and local stories.',
      translations: {
        fr: { bio: 'Specialiste de Chefchaouen pour balades gourmandes, points de vue caches et histoires locales.', city: 'Chefchaouen' },
        es: { bio: 'Especialista en Chefchaouen con rutas gastronomicas, miradores ocultos e historias locales.', city: 'Chefchaouen' },
        ar: { bio: 'متخصص في شفشاون يركز على جولات الطعام والإطلالات الخفية والحكايات المحلية.', city: 'شفشاون' },
      },
      city: 'Chefchaouen',
      languages: ['French', 'English', 'Spanish'],
      specialties: ['Food Tours', 'Photography', 'Culture'],
      ratingAvg: 4.8,
      reviewsCount: 88,
      hourlyRate: 22,
      isAvailable: true,
    },
  });

  const experienceSeeds = [
    {
      id: '11111111-1111-1111-1111-111111111111',
      title: 'Desert Glamping',
      category: 'POPULAR',
      description: 'Luxury tents, sunset camel ride, and dinner under the stars.',
      translations: {
        fr: { title: 'Glamping dans le desert', category: 'POPULAIRE', description: 'Tentes de luxe, balade a dos de chameau au coucher du soleil et diner sous les etoiles.', location: 'Desert d Agafay, Maroc' },
        es: { title: 'Glamping en el desierto', category: 'POPULAR', description: 'Tiendas de lujo, paseo en camello al atardecer y cena bajo las estrellas.', location: 'Desierto de Agafay, Marruecos' },
        ar: { title: 'تخييم فاخر في الصحراء', category: 'شائع', description: 'خيام فاخرة وركوب الجمال عند الغروب وعشاء تحت النجوم.', location: 'صحراء أكفاي، المغرب' },
      },
      pricePerNight: 120,
      location: 'Agafay Desert, Morocco',
      imageUrl: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80',
      isFeatured: true,
    },
    {
      id: '22222222-2222-2222-2222-222222222222',
      title: 'Mountain Cabin',
      category: 'ECO-LIVING',
      description: 'Cozy wooden cabin surrounded by pine forests and mountain air.',
      translations: {
        fr: { title: 'Cabane de montagne', category: 'ECO-LOGEMENT', description: 'Cabane en bois confortable entouree de pins et d air de montagne.', location: 'Ifrane, Maroc' },
        es: { title: 'Cabana de montana', category: 'ECO-VIDA', description: 'Acogedora cabana de madera rodeada de pinos y aire de montana.', location: 'Ifrane, Marruecos' },
        ar: { title: 'كوخ جبلي', category: 'حياة بيئية', description: 'كوخ خشبي دافئ محاط بغابات الصنوبر وهواء الجبال.', location: 'إفران، المغرب' },
      },
      pricePerNight: 90,
      location: 'Ifrane, Morocco',
      imageUrl: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80',
      isFeatured: true,
    },
    {
      id: '33333333-3333-3333-3333-333333333334',
      title: 'Beach Hut',
      category: 'TRENDING',
      description: 'Minimalist beach hut with a stunning ocean sunrise view.',
      translations: {
        fr: { title: 'Cabane de plage', category: 'TENDANCE', description: 'Cabane minimaliste avec vue magnifique sur le lever du soleil oceanique.', location: 'Essaouira, Maroc' },
        es: { title: 'Cabana de playa', category: 'TENDENCIA', description: 'Cabana minimalista con una vista impresionante del amanecer sobre el oceano.', location: 'Essaouira, Marruecos' },
        ar: { title: 'كوخ شاطئي', category: 'رائج', description: 'كوخ بسيط على الشاطئ بإطلالة مذهلة على شروق المحيط.', location: 'الصويرة، المغرب' },
      },
      pricePerNight: 75,
      location: 'Essaouira, Morocco',
      imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
      isFeatured: true,
    },
    {
      id: '44444444-4444-4444-4444-444444444445',
      title: 'Forest Dome',
      category: 'NATURE',
      description: 'Transparent dome inside a peaceful green forest retreat.',
      translations: {
        fr: { title: 'Dome forestier', category: 'NATURE', description: 'Dome transparent au coeur d une retraite forestiere verte et paisible.', location: 'Chefchaouen, Maroc' },
        es: { title: 'Domo del bosque', category: 'NATURALEZA', description: 'Domo transparente dentro de un tranquilo refugio verde.', location: 'Chefchaouen, Marruecos' },
        ar: { title: 'قبة الغابة', category: 'الطبيعة', description: 'قبة شفافة داخل ملاذ أخضر هادئ في الغابة.', location: 'شفشاون، المغرب' },
      },
      pricePerNight: 140,
      location: 'Chefchaouen, Morocco',
      imageUrl: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80',
      isFeatured: true,
    },
    {
      id: '55555555-5555-5555-5555-555555555556',
      title: 'Coastal Villa',
      category: 'LUXURY',
      description: 'Stunning villa with panoramic views of the Atlantic Ocean.',
      translations: {
        fr: { title: 'Villa cotiere', category: 'LUXE', description: 'Villa remarquable avec vue panoramique sur l ocean Atlantique.', location: 'Agadir, Maroc' },
        es: { title: 'Villa costera', category: 'LUJO', description: 'Villa impresionante con vistas panoramicas al oceano Atlantico.', location: 'Agadir, Marruecos' },
        ar: { title: 'فيلا ساحلية', category: 'فاخر', description: 'فيلا مذهلة بإطلالات بانورامية على المحيط الأطلسي.', location: 'أكادير، المغرب' },
      },
      pricePerNight: 200,
      location: 'Agadir, Morocco',
      imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
      isFeatured: true,
    },
    {
      id: '66666666-6666-6666-6666-666666666667',
      title: 'Riad Experience',
      category: 'CULTURAL',
      description: 'Traditional Moroccan riad in the heart of the medina.',
      translations: {
        fr: { title: 'Experience riad', category: 'CULTUREL', description: 'Riad marocain traditionnel au coeur de la medina.', location: 'Fes, Maroc' },
        es: { title: 'Experiencia en riad', category: 'CULTURAL', description: 'Riad marroqui tradicional en el corazon de la medina.', location: 'Fez, Marruecos' },
        ar: { title: 'تجربة الرياض', category: 'ثقافي', description: 'رياض مغربي تقليدي في قلب المدينة العتيقة.', location: 'فاس، المغرب' },
      },
      pricePerNight: 110,
      location: 'Fes, Morocco',
      imageUrl: 'https://images.unsplash.com/photo-1549294413-26f195200c16?auto=format&fit=crop&w=800&q=80',
      isFeatured: true,
    },
    {
      id: '77777777-7777-7777-7777-777777777777',
      title: 'Nomad Camp',
      category: 'ADVENTURE',
      description: 'Authentic Berber tent camp deep in the Sahara.',
      translations: {
        fr: { title: 'Camp nomade', category: 'AVENTURE', description: 'Camp de tentes berberes authentique au coeur du Sahara.', location: 'Merzouga, Maroc' },
        es: { title: 'Campamento nomada', category: 'AVENTURA', description: 'Autentico campamento bereber en lo profundo del Sahara.', location: 'Merzouga, Marruecos' },
        ar: { title: 'مخيم الرحل', category: 'مغامرة', description: 'مخيم أمازيغي أصيل في عمق الصحراء.', location: 'مرزوكة، المغرب' },
      },
      pricePerNight: 95,
      location: 'Merzouga, Morocco',
      imageUrl: 'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?auto=format&fit=crop&w=800&q=80',
      isFeatured: true,
    },
    {
      id: '88888888-8888-8888-8888-888888888888',
      title: 'Atlas Retreat',
      category: 'WELLNESS',
      description: 'Peaceful mountain retreat with spa and yoga facilities.',
      translations: {
        fr: { title: 'Retraite de l Atlas', category: 'BIEN-ETRE', description: 'Retraite paisible en montagne avec spa et espaces yoga.', location: 'Montagnes de l Atlas, Maroc' },
        es: { title: 'Retiro del Atlas', category: 'BIENESTAR', description: 'Tranquilo retiro de montana con spa e instalaciones de yoga.', location: 'Montanas del Atlas, Marruecos' },
        ar: { title: 'ملاذ الأطلس', category: 'عافية', description: 'ملاذ جبلي هادئ مع مرافق سبا ويوغا.', location: 'جبال الأطلس، المغرب' },
      },
      pricePerNight: 160,
      location: 'Atlas Mountains, Morocco',
      imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80',
      isFeatured: true,
    },
  ];

  const experiences = [];
  for (const experience of experienceSeeds) {
    experiences.push(
      await prisma.experience.upsert({
        where: { id: experience.id },
        update: experience,
        create: experience,
      }),
    );
  }

  await prisma.agency.upsert({
    where: { id: '33333333-3333-3333-3333-333333333333' },
    update: {},
    create: {
      id: '33333333-3333-3333-3333-333333333333',
      name: 'Atlas Travel House',
      logoUrl: 'https://dummyimage.com/200x200/0f3d5e/ffffff&text=Atlas',
      description: 'Curated Morocco trips for culture, coast, and desert lovers.',
      translations: {
        fr: { name: 'Atlas Travel House', description: 'Voyages au Maroc pour amateurs de culture, de cote et de desert.', city: 'Casablanca' },
        es: { name: 'Atlas Travel House', description: 'Viajes seleccionados por Marruecos para amantes de cultura, costa y desierto.', city: 'Casablanca' },
        ar: { name: 'بيت سفر الأطلس', description: 'رحلات مختارة في المغرب لعشاق الثقافة والساحل والصحراء.', city: 'الدار البيضاء' },
      },
      websiteUrl: 'https://atlas-travel-house.example.com',
      phone: '+212600000001',
      city: 'Casablanca',
      plans: {
        starter: { title: 'Weekend Escape', price: 199 },
        premium: { title: 'Private Circuit', price: 899 }
      },
    },
  });

  await prisma.booking.upsert({
    where: { id: '44444444-4444-4444-4444-444444444444' },
    update: {},
    create: {
      id: '44444444-4444-4444-4444-444444444444',
      userId: client.id,
      type: BookingType.GUIDE,
      guideId: guide.id,
      startDate: new Date('2026-04-12'),
      endDate: new Date('2026-04-12'),
      guests: 2,
      totalPrice: 50,
      status: BookingStatus.CONFIRMED,
    },
  });

  await prisma.booking.upsert({
    where: { id: '55555555-5555-5555-5555-555555555555' },
    update: {},
    create: {
      id: '55555555-5555-5555-5555-555555555555',
      userId: client.id,
      type: BookingType.EXPERIENCE,
      experienceId: experiences[0].id,
      startDate: new Date('2026-04-20'),
      endDate: new Date('2026-04-22'),
      guests: 2,
      totalPrice: 480,
      status: BookingStatus.PENDING,
    },
  });

  await prisma.wishlist.upsert({
    where: {
      userId_experienceId: {
        userId: client.id,
        experienceId: experiences[0].id,
      },
    },
    update: {},
    create: {
      userId: client.id,
      experienceId: experiences[0].id,
    },
  });

  console.log({
    adminEmail: admin.email,
    clientEmail: client.email,
    guideId: guide.id,
    secondGuideId: secondGuide.id,
    seededExperiences: experiences.length,
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
