const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const User = require('../models/userModel/user');
require('dotenv').config();

async function resetAdminUser() {
  try {
    await mongoose.connect(process.env.DATABASE);
    console.log('Connected to MongoDB');

    // Delete existing admin user
    await User.deleteOne({ role: 'admin' });
    console.log('Deleted existing admin user');

    // Create new admin user with bcryptjs hashed password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);

    const adminUser = await User.create({
      name: 'Admin',
      email: 'admin@example.com',
      password: hashedPassword,
      role: 'admin',
      pic: 'https://icon-library.com/images/anonymous-avatar-icon/anonymous-avatar-icon-25.jpg',
    });

    console.log('New admin user created successfully:');
    console.log('Email: admin@example.com');
    console.log('Password: admin123');
    
    process.exit(0);
  } catch (err) {
    console.error('Error:', err);
    process.exit(1);
  }
}

resetAdminUser(); 