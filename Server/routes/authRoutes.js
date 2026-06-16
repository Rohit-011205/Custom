import express from 'express';
import { body } from 'express-validator';
import { register, login, refreshToken, logout, getMe, createAdmin,getAllUsers, toggleUserActive } from '../controllers/authController.js';
import { protect, restrictTo } from '../middleware/authMiddleware.js';

const router = express.Router();

const registerValidators = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('role').optional().isIn(['exhibitor', 'visitor']).withMessage('Role must be exhibitor or visitor'),
];

const loginValidators = [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required'),
];

router.post('/register', registerValidators, register);
router.post('/login', loginValidators, login);
router.post('/refresh', refreshToken);

router.post('/logout', protect, logout);
router.get('/me', protect, getMe);

router.post('/create-admin', protect, restrictTo('admin'), createAdmin);

router.get('/users', protect, restrictTo('admin'), getAllUsers)
router.patch('/users/:id/toggle-active', protect, restrictTo('admin'), toggleUserActive)

export default router;