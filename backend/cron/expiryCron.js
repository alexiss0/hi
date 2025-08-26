import cron from 'node-cron';
import Announcement from '../models/Announcement.js';
import Document from '../models/Document.js';

const expiryCron = cron.schedule('0 0 * * *', async () => {
  try {
    console.log('Running expiry cron job...');
    const now = new Date();

    const expiredAnnouncements = await Announcement.updateMany(
      { expiryDate: { $lte: now }, isActive: true },
      { isActive: false }
    );

    const expiredDocuments = await Document.updateMany(
      { expiryDate: { $lte: now }, isActive: true },
      { isActive: false }
    );

    console.log(`Deactivated ${expiredAnnouncements.modifiedCount} expired announcements`);
    console.log(`Deactivated ${expiredDocuments.modifiedCount} expired documents`);
  } catch (error) {
    console.error('Error in expiry cron job:', error);
  }
});

export default expiryCron; 