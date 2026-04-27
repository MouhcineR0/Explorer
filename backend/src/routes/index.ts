import { Router } from 'express';
import adminRoutes from './admin.routes';
import agencyRoutes from './agency.routes';
import authRoutes from './auth.routes';
import bookingRoutes from './booking.routes';
import experienceRoutes from './experience.routes';
import guideRoutes from './guide.routes';
import homeRoutes from './home.routes';
import wishlistRoutes from './wishlist.routes';

const router = Router();

router.get('/health', (_req, res) => {
  res.json({ data: { status: 'ok' } });
});

router.use('/api/v1/auth', authRoutes);
router.use('/api/v1/admin', adminRoutes);
router.use('/api/v1/guides', guideRoutes);
router.use('/api/v1/experiences', experienceRoutes);
router.use('/api/v1/bookings', bookingRoutes);
router.use('/api/v1/agencies', agencyRoutes);
router.use('/api/v1/wishlist', wishlistRoutes);
router.use('/api/v1/home', homeRoutes);

export default router;
