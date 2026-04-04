import { Router } from 'express';
import { getHomeServices, getHomeSlides } from '../controllers/home.controller';

const router = Router();

router.get('/slides', getHomeSlides);
router.get('/services', getHomeServices);

export default router;
