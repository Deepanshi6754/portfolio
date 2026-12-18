const mongoose = require('mongoose');
const { isProduction } = require('../config/env');

const connectDB = async () => {
  const uri = process.env.MONGO_URI || (!isProduction ? 'mongodb://127.0.0.1:27017/portfolio' : '');
  if (!uri) {
    throw new Error('MONGO_URI environment variable is required in production.');
  }

  const conn = await mongoose.connect(uri);
  console.log(`MongoDB Connected: ${conn.connection.host}`);
  return conn;
};

module.exports = connectDB;
