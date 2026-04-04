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
      city: 'Marrakech',
      languages: ['English', 'French', 'Arabic'],
      specialties: ['History', 'Architecture', 'Food Tours'],
      ratingAvg: 4.9,
      reviewsCount: 132,
      hourlyRate: 25,
      isAvailable: true,
    },
  });

  const secondGuide = await prisma.guide.create({
    data: {
      bio: 'Chefchaouen specialist focused on food walks, hidden viewpoints, and local stories.',
      city: 'Chefchaouen',
      languages: ['French', 'English', 'Spanish'],
      specialties: ['Food Tours', 'Photography', 'Culture'],
      ratingAvg: 4.8,
      reviewsCount: 88,
      hourlyRate: 22,
      isAvailable: true,
    },
  }).catch(async () => {
    const existing = await prisma.guide.findFirst({ where: { city: 'Chefchaouen' } });
    if (!existing) {
      throw new Error('Failed to seed second guide');
    }
    return existing;
  });

  const experiences = await Promise.all([
    prisma.experience.upsert({
      where: { id: '11111111-1111-1111-1111-111111111111' },
      update: {},
      create: {
        id: '11111111-1111-1111-1111-111111111111',
        title: 'Desert Glamping',
        category: 'POPULAR',
        description: 'Luxury tents, sunset camel ride, and dinner under the stars.',
        pricePerNight: 120,
        location: 'Agafay Desert, Morocco',
        imageUrl: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80',
        isFeatured: true,
      },
    }),
    prisma.experience.upsert({
      where: { id: '22222222-2222-2222-2222-222222222222' },
      update: {},
      create: {
        id: '22222222-2222-2222-2222-222222222222',
        title: 'Blue City Retreat',
        category: 'CULTURAL',
        description: 'Stay in the heart of Chefchaouen with guided artisan visits.',
        pricePerNight: 95,
        location: 'Chefchaouen, Morocco',
        imageUrl: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80',
        isFeatured: true,
      },
    }),
  ]);

  await prisma.agency.upsert({
    where: { id: '33333333-3333-3333-3333-333333333333' },
    update: {},
    create: {
      id: '33333333-3333-3333-3333-333333333333',
      name: 'Atlas Travel House',
      logoUrl: 'https://dummyimage.com/200x200/0f3d5e/ffffff&text=Atlas',
      description: 'Curated Morocco trips for culture, coast, and desert lovers.',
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
