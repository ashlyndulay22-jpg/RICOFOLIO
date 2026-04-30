// backend/seedAdmin.js
require('dotenv').config();
const connectDB = require('./config/db');
const User      = require('./models/User');

(async () => {
  try {
    await connectDB();

    // Delete existing admin if it exists
    const deleted = await User.deleteOne({ email: 'admin@thefolio.com' });
    console.log('Deleted existing admin:', deleted.deletedCount);

    const user = await User.create({
      name:     'TheFolio Admin',
      email:    'admin@thefolio.com',
      password: 'Admin@123', // match your log output
      role:     'admin',
    });

    console.log('Admin account created successfully!');
    console.log('Email:    admin@thefolio.com');
    console.log('Password: Admin@123');n
    console.log('User ID:', user._id);

    process.exit(0);
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
})();
