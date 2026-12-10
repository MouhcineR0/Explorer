import { UserRole } from '@prisma/client';
import { Router } from 'express';
import { getAdminStats, listAdminBookings, listAdminUsers } from '../controllers/admin.controller';
import { requireAuth, requireRole } from '../middlewares/auth';
import { validate } from '../middlewares/validate';
import { paginationQuerySchema } from '../validators/common';

const router = Router();

router.use(requireAuth, requireRole(UserRole.ADMIN));
router.get('/stats', getAdminStats);
router.get('/users', validate(paginationQuerySchema, 'query'), listAdminUsers);
router.get('/bookings', validate(paginationQuerySchema, 'query'), listAdminBookings);

export default router;
