const mongoose = require('mongoose');
const { isProduction } = require('../config/env');

const connectDB = async () => {
  const uri = process.env.MONGO_URI || (!isProduction ? 'mongodb://127.0.0.1:27017/portfolio' : '');
  if (!uri) {
    throw new Error('MONGO_URI environment variable is required in production.');
  }

  const conn = await mongoose.connect(uri);
  console.log(`MongoDB Connected: ${conn.connection.host} (db: ${conn.connection.name})`);
  if (conn.connection.name === 'test') {
    console.warn('WARNING: Connected to default "test" database. Include your target database name (e.g., /portfolioDB) in MONGO_URI.');
  }
  return conn;
};

module.exports = connectDB;
