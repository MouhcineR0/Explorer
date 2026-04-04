import { Router } from 'express';
import { UserRole } from '@prisma/client';
import { createAgency, getAgencyById, listAgencies, updateAgency } from '../controllers/agency.controller';
import { requireAuth, requireRole } from '../middlewares/auth';
import { validate } from '../middlewares/validate';
import { agencyIdParamSchema, agencyUpsertSchema } from '../validators/agency.validator';

const router = Router();

router.get('/', listAgencies);
router.get('/:id', validate(agencyIdParamSchema, 'params'), getAgencyById);
router.post('/', requireAuth, requireRole(UserRole.ADMIN), validate(agencyUpsertSchema), createAgency);
router.patch(
  '/:id',
  requireAuth,
  requireRole(UserRole.ADMIN),
  validate(agencyIdParamSchema, 'params'),
  validate(agencyUpsertSchema.partial()),
  updateAgency,
);

export default router;
