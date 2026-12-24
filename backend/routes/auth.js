const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const { protect } = require('../middleware/auth');
const { createRateLimiter } = require('../middleware/security');
const { getJwtSecret, isProduction } = require('../config/env');

const loginLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: 'Too many login attempts. Please try again after 15 minutes.',
});

const generateToken = (id) => {
  return jwt.sign({ id }, getJwtSecret(), {
    expiresIn: '7d',
  });
};

// @route   POST /api/auth/login
// @desc    Authenticate admin & get token
// @access  Public (rate-limited)
router.post('/login', loginLimiter, async (req, res) => {
  try {
    const rawIdentifier = req.body?.username ?? req.body?.email;
    const password = req.body?.password;

    if (typeof rawIdentifier !== 'string' || typeof password !== 'string') {
      return res.status(400).json({ message: 'Please provide valid username/email and password strings' });
    }

    const cleanUser = rawIdentifier.trim();
    if (!cleanUser || !password) {
      return res.status(400).json({ message: 'Please provide username/email and password' });
    }

    const admin = await Admin.findOne({ username: cleanUser });

    if (admin && (await admin.matchPassword(password))) {
      return res.json({
        success: true,
        token: generateToken(admin._id),
        admin: {
          id: admin._id,
          username: admin.username,
          role: admin.role || 'admin',
        },
      });
    }

    return res.status(401).json({ message: 'Invalid username or password' });
  } catch (error) {
    return res.status(500).json({
      message: isProduction ? 'Authentication service error' : error.message,
    });
  }
});

// @route   GET /api/auth/verify
// @desc    Verify JWT token & return admin info
// @access  Private
router.get('/verify', protect, async (req, res) => {
  return res.json({
    success: true,
    admin: {
      id: req.admin._id,
      username: req.admin.username,
    },
  });
});

module.exports = router;
