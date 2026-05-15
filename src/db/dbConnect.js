const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
  try {
    // Thêm object cấu hình chứa tlsAllowInvalidCertificates
    await mongoose.connect(process.env.DB_URL, {
      tlsAllowInvalidCertificates: true, 
    });
    console.log('MongoDB connected successfully to Atlas!');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    process.exit(1);
  }
};

module.exports = connectDB;