import { Router } from 'express';
import { UserRole } from '@prisma/client';
import {
  createExperience,
  getExperienceById,
  listExperiences,
  updateExperience,
} from '../controllers/experience.controller';
import { requireAuth, requireRole } from '../middlewares/auth';
import { validate } from '../middlewares/validate';
import {
  experienceIdParamSchema,
  experienceQuerySchema,
  experienceUpsertSchema,
} from '../validators/experience.validator';

const router = Router();

router.get('/', validate(experienceQuerySchema, 'query'), listExperiences);
router.get('/:id', validate(experienceIdParamSchema, 'params'), getExperienceById);
router.post('/', requireAuth, requireRole(UserRole.ADMIN), validate(experienceUpsertSchema), createExperience);
router.patch(
  '/:id',
  requireAuth,
  requireRole(UserRole.ADMIN),
  validate(experienceIdParamSchema, 'params'),
  validate(experienceUpsertSchema.partial()),
  updateExperience,
);

export default router;
