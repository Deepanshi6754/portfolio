const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables FIRST
dotenv.config();

const connectDB = require('./config/db');
const apiRoutes = require('./routes/api');
const authRoutes = require('./routes/auth');
const Admin = require('./models/Admin');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', apiRoutes);
app.use('/api/auth', authRoutes);

// Simple root route
app.get('/', (req, res) => {
  res.send('MERN Portfolio API is running...');
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Server Error', error: err.message });
});

// Connect to Database, then start server
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  // Initialize default admin if not present
  const seedDefaultAdmin = async () => {
    try {
      const username = process.env.ADMIN_USER || 'admin';
      const adminExists = await Admin.findOne({ username });
      if (!adminExists) {
        const defaultAdmin = new Admin({
          username,
          password: process.env.ADMIN_PASS || 'admin123'
        });
        await defaultAdmin.save();
        console.log(`Default admin account created: ${username}`);
      }
    } catch (err) {
      console.error('Error seeding default admin account:', err.message);
    }
  };
  seedDefaultAdmin();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}).catch((err) => {
  console.error('Failed to connect to MongoDB:', err.message);
  process.exit(1);
});
