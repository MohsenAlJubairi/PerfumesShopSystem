import express from 'express';
import {
  sendMessage,
  getMessages,
  markAsRead,
  deleteMessage,
  getUnreadCount,
} from '../controllers/contactController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/', sendMessage);
router.get('/', protect, getMessages);
router.get('/unread-count', protect, getUnreadCount);
router.put('/:id/read', protect, markAsRead);
router.delete('/:id', protect, deleteMessage);

export default router;
