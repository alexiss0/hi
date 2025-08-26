import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
  applicantName: {
    type: String,
    required: true,
    trim: true
  },
  applicantEmail: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
  },
  serviceType: {
    type: String,
    required: true,
    enum: ['Food Delivery', 'Event Registration', 'Transport', 'Other']
  },
  details: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  submittedAt: {
    type: Date,
    default: Date.now
  },
  adminNotes: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

export default mongoose.model('Application', applicationSchema); 