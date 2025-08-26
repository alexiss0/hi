import express from 'express';
import {
  getDocuments,
  getDocumentsByCategory,
  getDocumentById,
  createDocument,
  updateDocument,
  deleteDocument,
  uploadDocument
} from '../controllers/documentController.js';
import { protect } from '../middleware/authMiddleware.js';
import multer from 'multer';

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.get('/', getDocuments);
router.get('/category/:category', getDocumentsByCategory);
router.get('/:id', getDocumentById);
router.post('/', protect, createDocument);
router.put('/:id', protect, updateDocument);
router.delete('/:id', protect, deleteDocument);
router.post('/upload', protect, upload.single('file'), uploadDocument);

export default router; 