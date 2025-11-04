import express from 'express';
import { bookTicket, getMyBookings } from '../controller/bookingController.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/book', verifyToken, bookTicket);
router.get('/mybookings', verifyToken, getMyBookings);

export default router;
