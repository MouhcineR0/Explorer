import { Router } from 'express';
import { addToWishlist, listWishlist, removeFromWishlist } from '../controllers/wishlist.controller';
import { requireAuth } from '../middlewares/auth';
import { validate } from '../middlewares/validate';
import { createWishlistSchema, wishlistExperienceParamSchema } from '../validators/wishlist.validator';

const router = Router();

router.use(requireAuth);
router.get('/', listWishlist);
router.post('/', validate(createWishlistSchema), addToWishlist);
router.delete('/:experienceId', validate(wishlistExperienceParamSchema, 'params'), removeFromWishlist);

export default router;
