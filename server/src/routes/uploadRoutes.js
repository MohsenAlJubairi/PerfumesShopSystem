import express from 'express';
import { uploadImage, uploadImages } from '../controllers/uploadController.js';
import { protect } from '../middleware/auth.js';
import { uploadSingle, uploadMultiple } from '../middleware/upload.js';

const router = express.Router();

router.post('/', protect, uploadSingle, uploadImage);
router.post('/single', protect, uploadSingle, uploadImage);
router.post('/multiple', protect, uploadMultiple, uploadImages);

export default router;
