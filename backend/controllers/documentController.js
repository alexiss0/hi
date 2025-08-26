import Document from '../models/Document.js';
import cloudinary from '../config/cloudinary.js';

export const getDocuments = async (req, res) => {
  try {
    const documents = await Document.find({ isActive: true }).sort({ uploadedAt: -1 });
    res.json(documents);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const getDocumentsByCategory = async (req, res) => {
  try {
    const documents = await Document.find({ category: req.params.category, isActive: true }).sort({ uploadedAt: -1 });
    res.json(documents);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const getDocumentById = async (req, res) => {
  try {
    const document = await Document.findById(req.params.id);
    if (!document) {
      return res.status(404).json({ message: 'Document not found' });
    }
    res.json(document);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const createDocument = async (req, res) => {
  try {
    const { title, category, expiryDate, fileUrl } = req.body;
    if (!title || !category || !expiryDate || !fileUrl) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }
    const document = new Document({ title, category, expiryDate, fileUrl });
    const createdDocument = await document.save();
    res.status(201).json(createdDocument);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const updateDocument = async (req, res) => {
  try {
    const { title, category, expiryDate, fileUrl } = req.body;
    const document = await Document.findById(req.params.id);
    if (!document) {
      return res.status(404).json({ message: 'Document not found' });
    }
    document.title = title || document.title;
    document.category = category || document.category;
    document.expiryDate = expiryDate || document.expiryDate;
    document.fileUrl = fileUrl || document.fileUrl;

    const updatedDocument = await document.save();
    res.json(updatedDocument);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const deleteDocument = async (req, res) => {
  try {
    const document = await Document.findById(req.params.id);
    if (!document) {
      return res.status(404).json({ message: 'Document not found' });
    }
    if (document.fileUrl) {
      try {
        const publicId = document.fileUrl.split('/').pop().split('.')[0];
        await cloudinary.uploader.destroy(publicId);
      } catch (cloudinaryError) {
        console.error('Error deleting from Cloudinary:', cloudinaryError);
      }
    }
    await document.deleteOne();
    res.json({ message: 'Document removed' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const uploadDocument = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }
    const result = await cloudinary.uploader.upload(req.file.path, { folder: 'documents', resource_type: 'auto' });
    res.json({ url: result.secure_url, public_id: result.public_id });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
}; 