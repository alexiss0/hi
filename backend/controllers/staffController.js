import Staff from '../models/Staff.js';
import cloudinary from '../config/cloudinary.js';

export const getStaff = async (req, res) => {
  try {
    const staff = await Staff.find({ isActive: true }).sort({ name: 1 });
    res.json(staff);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const getStaffById = async (req, res) => {
  try {
    const staffMember = await Staff.findById(req.params.id);
    if (!staffMember) {
      return res.status(404).json({ message: 'Staff member not found' });
    }
    res.json(staffMember);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const createStaff = async (req, res) => {
  try {
    const { name, position, photoUrl, contact, bio } = req.body;
    if (!name || !position || !photoUrl || !bio) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }
    const staff = new Staff({ name, position, photoUrl, contact, bio });
    const createdStaff = await staff.save();
    res.status(201).json(createdStaff);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const updateStaff = async (req, res) => {
  try {
    const { name, position, photoUrl, contact, bio } = req.body;
    const staff = await Staff.findById(req.params.id);
    if (!staff) {
      return res.status(404).json({ message: 'Staff member not found' });
    }
    staff.name = name || staff.name;
    staff.position = position || staff.position;
    staff.photoUrl = photoUrl || staff.photoUrl;
    staff.contact = contact || staff.contact;
    staff.bio = bio || staff.bio;

    const updatedStaff = await staff.save();
    res.json(updatedStaff);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const deleteStaff = async (req, res) => {
  try {
    const staff = await Staff.findById(req.params.id);
    if (!staff) {
      return res.status(404).json({ message: 'Staff member not found' });
    }
    if (staff.photoUrl) {
      try {
        const publicId = staff.photoUrl.split('/').pop().split('.')[0];
        await cloudinary.uploader.destroy(publicId);
      } catch (cloudinaryError) {
        console.error('Error deleting from Cloudinary:', cloudinaryError);
      }
    }
    await staff.deleteOne();
    res.json({ message: 'Staff member removed' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const uploadPhoto = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }
    const result = await cloudinary.uploader.upload(req.file.path, { folder: 'staff', resource_type: 'image' });
    res.json({ url: result.secure_url, public_id: result.public_id });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
}; 