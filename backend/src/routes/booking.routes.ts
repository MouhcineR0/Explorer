import { Router } from 'express';
import { createBooking, listBookings, updateBooking } from '../controllers/booking.controller';
import { requireAuth } from '../middlewares/auth';
import { validate } from '../middlewares/validate';
import { bookingIdParamSchema, createBookingSchema, updateBookingSchema } from '../validators/booking.validator';

const router = Router();

router.use(requireAuth);
router.get('/', listBookings);
router.post('/', validate(createBookingSchema), createBooking);
router.patch('/:id', validate(bookingIdParamSchema, 'params'), validate(updateBookingSchema), updateBooking);

export default router;
