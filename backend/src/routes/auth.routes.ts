import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { changePassword, login, logout, logoutAll, me, refresh, signup, updateProfile } from '../controllers/auth.controller';
import { requireAuth } from '../middlewares/auth';
import { validate } from '../middlewares/validate';
import {
  changePasswordSchema,
  loginSchema,
  logoutSchema,
  refreshSchema,
  signupSchema,
  updateProfileSchema,
} from '../validators/auth.validator';

const router = Router();

const authRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
});

router.post('/signup', authRateLimit, validate(signupSchema), signup);
router.post('/login', authRateLimit, validate(loginSchema), login);
router.post('/logout', validate(logoutSchema), logout);
router.post('/refresh', validate(refreshSchema), refresh);
router.get('/me', requireAuth, me);
router.patch('/me', requireAuth, validate(updateProfileSchema), updateProfile);
router.post('/change-password', requireAuth, validate(changePasswordSchema), changePassword);
router.post('/logout-all', requireAuth, logoutAll);

export default router;
