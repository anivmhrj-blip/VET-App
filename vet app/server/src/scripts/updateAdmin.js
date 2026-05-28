const mongoose = require('mongoose');
const User = require('../models/userModel/user');
require('dotenv').config();

async function updateAdmin() {
  try {
    await mongoose.connect(process.env.DATABASE);
    console.log('Connected to MongoDB');

    // Find admin user and update email
    const admin = await User.findOne({ role: 'admin' });
    if (!admin) {
      console.log('No admin user found');
      process.exit(1);
    }

    admin.email = 'aniv@admin.com';
    await admin.save();

    console.log('Admin email updated successfully');
    console.log('New admin credentials:');
    console.log('Email: aniv@admin.com');
    console.log('Password: password123');
    
    process.exit(0);
  } catch (err) {
    console.error('Error:', err);
    process.exit(1);
  }
}

updateAdmin(); 