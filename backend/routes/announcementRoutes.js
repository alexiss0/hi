import express from 'express';
import { 
  getAnnouncements,
  getAnnouncementById,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
  uploadAttachment
} from '../controllers/announcementController.js';
import { protect } from '../middleware/authMiddleware.js';
import multer from 'multer';

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.get('/', getAnnouncements);
router.get('/:id', getAnnouncementById);
router.post('/', protect, createAnnouncement);
router.put('/:id', protect, updateAnnouncement);
router.delete('/:id', protect, deleteAnnouncement);
router.post('/upload', protect, upload.single('file'), uploadAttachment);

export default router; 