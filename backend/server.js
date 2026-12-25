const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

// Load environment variables FIRST
dotenv.config();

const connectDB = require('./config/db');
const { isProduction, getJwtSecret, getAllowedOrigins } = require('./config/env');
const { securityHeaders, sanitizeInput } = require('./middleware/security');
const apiRoutes = require('./routes/api');
const authRoutes = require('./routes/auth');
const Admin = require('./models/Admin');

// Fail fast in production if JWT_SECRET is missing or weak
getJwtSecret();

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);

// Security & CORS middleware
app.use(securityHeaders);

const allowedOrigins = getAllowedOrigins();
const corsOptions = {
  origin(origin, callback) {
    // Allow same-origin / server-to-server requests with no Origin header
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error('Origin not allowed by CORS'));
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  optionsSuccessStatus: 204,
};

app.use(cors(corsOptions));
app.options('*', cors(corsOptions));

app.use(express.json({ limit: '20kb' }));
app.use(sanitizeInput);

// Routes
app.use('/api', apiRoutes);
app.use('/api/auth', authRoutes);

// Health check & root route
app.get('/api/health', (req, res) => {
  return res.json({
    status: 'ok',
    dbConnected: mongoose.connection.readyState === 1,
  });
});

app.get('/', (req, res) => {
  return res.send('MERN Portfolio API is running...');
});

// 404 handler for unknown API routes
app.use('/api', (req, res) => {
  return res.status(404).json({ message: 'API endpoint not found' });
});

// Global error handling middleware (never leak stack traces in production)
app.use((err, req, res, next) => {
  if (err && err.message === 'Origin not allowed by CORS') {
    return res.status(403).json({ message: 'CORS policy: origin not allowed' });
  }
  if (err && err.type === 'entity.too.large') {
    return res.status(413).json({ message: 'Request payload too large' });
  }
  console.error(isProduction ? err.message : err.stack);
  return res.status(500).json({
    message: isProduction ? 'Server error' : err.message,
  });
});

const PORT = Number(process.env.PORT) || 5000;
const HOST = '0.0.0.0';

async function ensureConfiguredAdmin() {
  const username = process.env.ADMIN_USER;
  const password = process.env.ADMIN_PASS;

  if (!username || !password) {
    if (isProduction) {
      console.log('ADMIN_USER / ADMIN_PASS not set — skipping automatic admin creation.');
    }
    return;
  }

  try {
    const adminExists = await Admin.findOne({ username: username.trim() });
    if (!adminExists) {
      const admin = new Admin({ username: username.trim(), password });
      await admin.save();
      console.log('Initial admin account configured.');
    }
  } catch (err) {
    console.error('Error initializing admin account:', err.message);
  }
}

if (require.main === module) {
  connectDB()
    .then(async () => {
      await ensureConfiguredAdmin();
      app.listen(PORT, HOST, () => {
        console.log(`Server running on http://${HOST}:${PORT}`);
      });
    })
    .catch((err) => {
      console.error('Failed to connect to MongoDB:', err.message);
      process.exit(1);
    });
}

module.exports = app;
