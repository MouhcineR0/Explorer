import { UserRole } from '@prisma/client';
import { Router } from 'express';
import { getAdminStats, listAdminBookings, listAdminUsers } from '../controllers/admin.controller';
import { requireAuth, requireRole } from '../middlewares/auth';

const router = Router();

router.use(requireAuth, requireRole(UserRole.ADMIN));
router.get('/stats', getAdminStats);
router.get('/users', listAdminUsers);
router.get('/bookings', listAdminBookings);

export default router;
