import express from 'express';
import {
  createExhibition,
  getExhibitions,
  getExhibitionById,
  updateExhibition,
  deleteExhibition,
  updateExhibitionStatus,
  createStall,
  createBulkStalls,
  getStallsByExhibition,
  getStallById,
  updateStall,
  deleteStall,
  updateStallStatus,
} from '../controllers/exhibitionController.js';
import { protect, restrictTo } from '../middleware/authMiddleware.js';

const router = express.Router();

// ─── EXHIBITIONS ───────────────────────────────────────────────
router.post('/', protect, restrictTo('admin'), createExhibition);
router.get('/', protect, getExhibitions);
router.get('/:id', protect, getExhibitionById);
router.put('/:id', protect, restrictTo('admin'), updateExhibition);
router.delete('/:id', protect, restrictTo('admin'), deleteExhibition);
router.patch('/:id/status', protect, restrictTo('admin'), updateExhibitionStatus);

// ─── STALLS (nested under exhibition) ─────────────────────────
router.post('/:id/stalls', protect, restrictTo('admin'), createStall);
router.post('/:id/stalls/bulk', protect, restrictTo('admin'), createBulkStalls);
router.get('/:id/stalls', protect, getStallsByExhibition);

export default router;