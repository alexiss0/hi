import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import connectDB from '../config/db.js';
import Admin from '../models/Admin.js';

// Load env
dotenv.config();

// Change these if needed or pass via env
const ADMIN_EMAIL = process.env.SEED_ADMIN_EMAIL || 'ngobokaben@gmail.com';
const ADMIN_PASSWORD = process.env.SEED_ADMIN_PASSWORD || 'ngobokaben@gmail.com';

(async () => {
  try {
    await connectDB();

    const existing = await Admin.findOne({ email: ADMIN_EMAIL });
    const hashed = await bcrypt.hash(ADMIN_PASSWORD, 10);

    if (existing) {
      existing.password = hashed;
      await existing.save();
      console.log(`Updated existing admin: ${ADMIN_EMAIL}`);
    } else {
      await Admin.create({ email: ADMIN_EMAIL, password: hashed });
      console.log(`Created admin: ${ADMIN_EMAIL}`);
    }

    console.log('Done.');
    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  }
})();