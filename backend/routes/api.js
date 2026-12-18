const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { validateObjectId, createRateLimiter } = require('../middleware/security');
const { isProduction } = require('../config/env');

const Project = require('../models/Project');
const Skill = require('../models/Skill');
const Certification = require('../models/Certification');
const Experience = require('../models/Experience');
const Achievement = require('../models/Achievement');
const Service = require('../models/Service');
const Contact = require('../models/Contact');

function pickFields(body, allowedFields) {
  const result = {};
  if (!body || typeof body !== 'object') return result;
  for (const field of allowedFields) {
    if (Object.prototype.hasOwnProperty.call(body, field) && body[field] !== undefined) {
      result[field] = body[field];
    }
  }
  return result;
}

function registerCrudRoutes(pathName, Model, label, allowedFields) {
  router.get(`/${pathName}`, async (req, res) => {
    try {
      const items = await Model.find().lean();
      return res.json(items);
    } catch (err) {
      return res.status(500).json({ message: isProduction ? `Failed to load ${pathName}` : err.message });
    }
  });

  router.post(`/${pathName}`, protect, async (req, res) => {
    try {
      const payload = pickFields(req.body, allowedFields);
      const created = new Model(payload);
      const saved = await created.save();
      return res.status(201).json(saved);
    } catch (err) {
      return res.status(400).json({ message: err.message });
    }
  });

  router.put(`/${pathName}/:id`, protect, validateObjectId, async (req, res) => {
    try {
      const payload = pickFields(req.body, allowedFields);
      const updated = await Model.findByIdAndUpdate(req.params.id, payload, {
        new: true,
        runValidators: true,
      });
      if (!updated) return res.status(404).json({ message: `${label} not found` });
      return res.json(updated);
    } catch (err) {
      return res.status(400).json({ message: err.message });
    }
  });

  router.delete(`/${pathName}/:id`, protect, validateObjectId, async (req, res) => {
    try {
      const deleted = await Model.findByIdAndDelete(req.params.id);
      if (!deleted) return res.status(404).json({ message: `${label} not found` });
      return res.json({ message: `${label} deleted successfully` });
    } catch (err) {
      return res.status(500).json({ message: isProduction ? `Failed to delete ${label}` : err.message });
    }
  });
}

registerCrudRoutes('projects', Project, 'Project', [
  'title',
  'description',
  'technologies',
  'image',
  'githubUrl',
  'liveUrl',
  'featured',
]);
registerCrudRoutes('skills', Skill, 'Skill', ['name', 'category', 'percentage', 'icon']);
registerCrudRoutes('certifications', Certification, 'Certification', [
  'title',
  'issuer',
  'date',
  'image',
  'verifyUrl',
]);
registerCrudRoutes('experiences', Experience, 'Experience', [
  'role',
  'company',
  'duration',
  'type',
  'description',
]);
registerCrudRoutes('achievements', Achievement, 'Achievement', [
  'title',
  'value',
  'details',
  'category',
  'icon',
]);
registerCrudRoutes('services', Service, 'Service', ['title', 'description', 'icon']);

const contactLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: 'Too many contact submissions from this IP. Please try again later.',
});

// @route   POST /api/contact
// @desc    Create a contact submission with validation, spam honeypot & rate limit
// @access  Public
router.post('/contact', contactLimiter, async (req, res) => {
  try {
    // Honeypot check: automated bots filling hidden 'website' field receive silent acceptance without saving
    if (req.body && typeof req.body.website === 'string' && req.body.website.trim().length > 0) {
      return res.status(201).json({
        success: true,
        message: 'Message sent successfully! Thank you.',
      });
    }

    const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    const email = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
    const subject = typeof req.body?.subject === 'string' ? req.body.subject.trim() : '';
    const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (name.length > 100 || email.length > 160 || subject.length > 200 || message.length > 3000) {
      return res.status(400).json({ message: 'Input exceeds maximum allowed length' });
    }

    if (message.length < 10) {
      return res.status(400).json({ message: 'Message must be at least 10 characters' });
    }

    const newContact = new Contact({ name, email, subject, message });
    const savedContact = await newContact.save();

    // Trigger optional email notification if SMTP is configured
    try {
      if (process.env.SMTP_HOST && process.env.SMTP_USER) {
        const nodemailer = require('nodemailer');
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT) || 587,
          secure: process.env.SMTP_SECURE === 'true',
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        });

        const safeName = name.replace(/[\r\n"]/g, '');
        const safeSubject = subject.replace(/[\r\n]/g, ' ');
        const mailOptions = {
          from: process.env.SMTP_USER,
          replyTo: `"${safeName}" <${email}>`,
          to: process.env.NOTIFICATION_EMAIL || process.env.SMTP_USER,
          subject: `Portfolio Contact: ${safeSubject}`,
          text: `New portfolio contact submission:\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
        };

        transporter.sendMail(mailOptions).catch((mailErr) => {
          console.warn('Mail sending failed:', mailErr.message);
        });
      }
    } catch (mailLoaderErr) {
      console.warn('Nodemailer failed to initialize:', mailLoaderErr.message);
    }

    return res.status(201).json({
      success: true,
      message: 'Message sent successfully! Thank you.',
      data: {
        id: savedContact._id,
        createdAt: savedContact.createdAt,
      },
    });
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }
    return res.status(500).json({
      message: isProduction ? 'Unable to submit message right now' : err.message,
    });
  }
});

// @route   GET /api/contacts
// @desc    Get all contact inquiries
// @access  Private
router.get('/contacts', protect, async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 }).lean();
    return res.json(contacts);
  } catch (err) {
    return res.status(500).json({ message: isProduction ? 'Failed to load messages' : err.message });
  }
});

// @route   DELETE /api/contacts/:id
// @desc    Delete a contact inquiry
// @access  Private
router.delete('/contacts/:id', protect, validateObjectId, async (req, res) => {
  try {
    const deleted = await Contact.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Message not found' });
    return res.json({ message: 'Message deleted successfully' });
  } catch (err) {
    return res.status(500).json({ message: isProduction ? 'Failed to delete message' : err.message });
  }
});

module.exports = router;
