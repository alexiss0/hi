import express from 'express';
import {
  submitMessage,
  getMessages,
  getMessageById,
  markAsRead,
  deleteMessage
} from '../controllers/messageController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', submitMessage);
router.get('/', protect, getMessages);
router.get('/:id', protect, getMessageById);
router.put('/:id/read', protect, markAsRead);
router.delete('/:id', protect, deleteMessage);

export default router; 