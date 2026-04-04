import { Router } from 'express';
import { UserRole } from '@prisma/client';
import { createGuide, getGuideById, listGuides, updateGuide } from '../controllers/guide.controller';
import { requireAuth, requireRole } from '../middlewares/auth';
import { validate } from '../middlewares/validate';
import { guideIdParamSchema, guideQuerySchema, guideUpsertSchema } from '../validators/guide.validator';

const router = Router();

router.get('/', validate(guideQuerySchema, 'query'), listGuides);
router.get('/:id', validate(guideIdParamSchema, 'params'), getGuideById);
router.post('/', requireAuth, requireRole(UserRole.ADMIN), validate(guideUpsertSchema), createGuide);
router.patch(
  '/:id',
  requireAuth,
  requireRole(UserRole.ADMIN),
  validate(guideIdParamSchema, 'params'),
  validate(guideUpsertSchema.partial()),
  updateGuide,
);

export default router;
