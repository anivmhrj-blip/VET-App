const mongoose = require('mongoose')
const colors = require('colors');

module.exports = async () => {
  try {
    if (!process.env.DATABASE) {
      throw new Error('DATABASE environment variable is not defined');
    }

    const conn = await mongoose.connect(process.env.DATABASE, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });

    console.log(`Connected to database: ${conn.connection.host}`.cyan.underline);
    
    // Handle connection errors after initial connection
    mongoose.connection.on('error', err => {
      console.error('MongoDB connection error:', err);
    });

    mongoose.connection.on('disconnected', () => {
      console.log('MongoDB disconnected');
    });

    return conn;
  } catch (error) {
    console.error('Database connection error:', error.message);
    process.exit(1);
  }
}
