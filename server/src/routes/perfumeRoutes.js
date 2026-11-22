import express from 'express';
import {
  getAllPerfumes,
  getFeaturedPerfumes,
  getPerfumeBySlug,
  createPerfume,
  updatePerfume,
  deletePerfume,
  getPerfumeStats,
} from '../controllers/perfumeController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// المسارات العامة
router.get('/', getAllPerfumes);
router.get('/featured', getFeaturedPerfumes);
router.get('/stats', protect, getPerfumeStats);
router.get('/:slug', getPerfumeBySlug);

// مسارات الإدارة (تتطلب تسجيل دخول)
router.post('/', protect, createPerfume);
router.put('/:id', protect, updatePerfume);
router.delete('/:id', protect, deletePerfume);

export default router;
