const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const User = require('../models/userModel/user');
require('dotenv').config();

async function rehashPasswords() {
  try {
    await mongoose.connect(process.env.DATABASE);
    console.log('Connected to MongoDB');

    // Get all users
    const users = await User.find({});
    console.log(`Found ${users.length} users`);

    // Set a temporary password for all users
    const tempPassword = 'password123';
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(tempPassword, salt);

    // Update each user's password
    for (const user of users) {
      user.password = hashedPassword;
      await user.save();
      console.log(`Updated password for user: ${user.email}`);
    }

    console.log('\nAll passwords have been reset to: password123');
    console.log('Please inform users to log in with this temporary password and change it immediately.');
    
    process.exit(0);
  } catch (err) {
    console.error('Error:', err);
    process.exit(1);
  }
}

rehashPasswords(); 