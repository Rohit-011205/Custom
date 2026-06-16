import express from 'express';
import {
  getStallById,
  updateStall,
  deleteStall,
  updateStallStatus,
} from '../controllers/exhibitionController.js';
import { protect, restrictTo } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/:id', protect, getStallById);
router.put('/:id', protect, restrictTo('admin'), updateStall);
router.delete('/:id', protect, restrictTo('admin'), deleteStall);
router.patch('/:id/status', protect, restrictTo('admin'), updateStallStatus);

export default router;