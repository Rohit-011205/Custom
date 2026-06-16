import express from 'express';
import {
  createBooking,
  getMyBookings,
  getBookingById,
  getAllBookings,
  updateBookingStatus,
  cancelBooking,
  getTicket,
} from '../controllers/bookingController.js';
import { protect, restrictTo } from '../middleware/authMiddleware.js';

const router = express.Router();

// Exhibitor
router.post('/', protect, restrictTo('exhibitor'), createBooking);
router.get('/my', protect, restrictTo('exhibitor'), getMyBookings);
router.delete('/:id', protect, restrictTo('exhibitor'), cancelBooking);
router.get('/:id/ticket', protect, restrictTo('exhibitor'), getTicket);

// Admin
router.get('/', protect, restrictTo('admin'), getAllBookings);
router.patch('/:id/status', protect, restrictTo('admin'), updateBookingStatus);

// Both exhibitor (own) + admin
router.get('/:id', protect, restrictTo('admin', 'exhibitor'), getBookingById);

export default router;