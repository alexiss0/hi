import Announcement from '../models/Announcement.js';
import cloudinary from '../config/cloudinary.js';

export const getAnnouncements = async (req, res) => {
  try {
    const announcements = await Announcement.find({ isActive: true }).sort({ date: -1 });
    res.json(announcements);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const getAnnouncementById = async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id);
    if (!announcement) {
      return res.status(404).json({ message: 'Announcement not found' });
    }
    res.json(announcement);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const createAnnouncement = async (req, res) => {
  try {
    const { title, description, category, expiryDate, attachments } = req.body;
    if (!title || !description || !category || !expiryDate) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }
    const announcement = new Announcement({ title, description, category, expiryDate, attachments: attachments || [] });
    const createdAnnouncement = await announcement.save();
    res.status(201).json(createdAnnouncement);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const updateAnnouncement = async (req, res) => {
  try {
    const { title, description, category, expiryDate, attachments } = req.body;
    const announcement = await Announcement.findById(req.params.id);
    if (!announcement) {
      return res.status(404).json({ message: 'Announcement not found' });
    }
    announcement.title = title || announcement.title;
    announcement.description = description || announcement.description;
    announcement.category = category || announcement.category;
    announcement.expiryDate = expiryDate || announcement.expiryDate;
    announcement.attachments = attachments || announcement.attachments;

    const updatedAnnouncement = await announcement.save();
    res.json(updatedAnnouncement);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const deleteAnnouncement = async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id);
    if (!announcement) {
      return res.status(404).json({ message: 'Announcement not found' });
    }
    if (announcement.attachments && announcement.attachments.length > 0) {
      for (const attachment of announcement.attachments) {
        try {
          await cloudinary.uploader.destroy(attachment);
        } catch (cloudinaryError) {
          console.error('Error deleting from Cloudinary:', cloudinaryError);
        }
      }
    }
    await announcement.deleteOne();
    res.json({ message: 'Announcement removed' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const uploadAttachment = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }
    const result = await cloudinary.uploader.upload(req.file.path, { folder: 'announcements', resource_type: 'auto' });
    res.json({ url: result.secure_url, public_id: result.public_id });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
}; 