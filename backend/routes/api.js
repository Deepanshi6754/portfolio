const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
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
const Profile = require('../models/Profile');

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

function registerCrudRoutes(pathName, Model, label, allowedFields, sortSpec = null) {
  router.get(`/${pathName}`, async (req, res) => {
    try {
      const query = Model.find();
      if (sortSpec) query.sort(sortSpec);
      const items = await query.lean();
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

registerCrudRoutes(
  'projects',
  Project,
  'Project',
  [
    'title',
    'category',
    'role',
    'description',
    'technologies',
    'highlights',
    'architecture',
    'image',
    'githubUrl',
    'liveUrl',
    'featured',
    'order',
  ],
  { order: 1, createdAt: 1 }
);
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
        message: 'Your message has been sent successfully!',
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
    await newContact.validate();

    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message: 'Database is currently unavailable. Please try again shortly.',
      });
    }

    const savedContact = await newContact.save();

    // Trigger email notification if SMTP is configured
    let emailSent = false;
    try {
      if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
        const nodemailer = require('nodemailer');
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT) || 587,
          secure: process.env.SMTP_SECURE === 'true',
          connectionTimeout: 5000,
          greetingTimeout: 5000,
          socketTimeout: 5000,
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        });

        const escapeHtml = (str) =>
          String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');

        const safeName = name.replace(/[\r\n"]/g, '');
        const safeSubject = subject.replace(/[\r\n]/g, ' ');
        const recipient =
          process.env.NOTIFICATION_EMAIL || 'deepanshikalkhandya@gmail.com';

        const mailOptions = {
          from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
          replyTo: `"${safeName}" <${email}>`,
          to: recipient,
          subject: `Portfolio Contact: ${safeSubject}`,
          text: `New portfolio contact submission:\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
          html: `
            <div style="font-family: Inter, Arial, sans-serif; max-width: 600px; color: #111827;">
              <h2 style="margin-bottom: 12px; color: #E26347;">New Portfolio Inquiry</h2>
              <p><strong>Name:</strong> ${escapeHtml(name)}</p>
              <p><strong>Email:</strong> ${escapeHtml(email)}</p>
              <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
              <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 16px 0;" />
              <p style="white-space: pre-wrap; line-height: 1.6;">${escapeHtml(message)}</p>
            </div>
          `,
        };

        await transporter.sendMail(mailOptions);
        emailSent = true;
      }
    } catch (mailErr) {
      console.warn('Mail sending failed:', mailErr.message);
    }

    return res.status(201).json({
      success: true,
      emailSent,
      message: 'Your message has been sent successfully!',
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

// @route   PATCH /api/contacts/:id/read
// @desc    Mark a contact message as read or unread
// @access  Private
router.patch('/contacts/:id/read', protect, validateObjectId, async (req, res) => {
  try {
    const existing = await Contact.findById(req.params.id);
    if (!existing) return res.status(404).json({ message: 'Message not found' });

    const nextRead = typeof req.body?.read === 'boolean' ? req.body.read : !existing.read;
    existing.read = nextRead;
    const updated = await existing.save();

    return res.json(updated);
  } catch (err) {
    return res.status(400).json({ message: err.message });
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

// @route   GET /api/stats
// @desc    Dashboard aggregate counts and recent records
// @access  Private
router.get('/stats', protect, async (req, res) => {
  try {
    const [
      projects,
      skills,
      experiences,
      certifications,
      achievements,
      services,
      contacts,
      unreadMessages,
      recentMessages,
      recentProjects,
    ] = await Promise.all([
      Project.countDocuments(),
      Skill.countDocuments(),
      Experience.countDocuments(),
      Certification.countDocuments(),
      Achievement.countDocuments(),
      Service.countDocuments(),
      Contact.countDocuments(),
      Contact.countDocuments({ read: { $ne: true } }),
      Contact.find().sort({ createdAt: -1 }).limit(5).lean(),
      Project.find().sort({ order: 1, createdAt: -1 }).limit(5).lean(),
    ]);

    return res.json({
      counts: {
        projects,
        skills,
        experiences,
        certifications,
        achievements,
        services,
        contacts,
        unreadMessages,
      },
      recentMessages,
      recentProjects,
    });
  } catch (err) {
    return res.status(500).json({ message: isProduction ? 'Failed to load dashboard stats' : err.message });
  }
});

const PROFILE_FIELDS = [
  'name',
  'headline',
  'about',
  'email',
  'phone',
  'location',
  'githubUrl',
  'linkedinUrl',
  'resumeUrl',
  'profileImage',
  'availability',
  'siteTitle',
  'metaDescription',
  'socialLinks',
];

async function getProfileDoc() {
  const doc = await Profile.findOne({ singletonKey: 'primary' }).lean();
  if (doc) return doc;
  return new Profile({ singletonKey: 'primary' }).toObject();
}

async function handleProfileUpdate(req, res) {
  try {
    const payload = pickFields(req.body, PROFILE_FIELDS);
    if (Array.isArray(payload.socialLinks)) {
      payload.socialLinks = payload.socialLinks
        .filter((item) => item && typeof item.label === 'string' && typeof item.url === 'string')
        .map((item) => ({ label: item.label.trim(), url: item.url.trim() }))
        .filter((item) => item.label && item.url);
    }

    const updated = await Profile.findOneAndUpdate(
      { singletonKey: 'primary' },
      { $set: payload, $setOnInsert: { singletonKey: 'primary' } },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    ).lean();

    return res.json(updated);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
}

router.get('/profile', async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ message: 'Database temporarily unavailable' });
    }
    return res.json(await getProfileDoc());
  } catch (err) {
    return res.status(500).json({ message: isProduction ? 'Failed to load profile' : err.message });
  }
});
router.put('/profile', protect, handleProfileUpdate);

router.get('/settings', async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ message: 'Database temporarily unavailable' });
    }
    return res.json(await getProfileDoc());
  } catch (err) {
    return res.status(500).json({ message: isProduction ? 'Failed to load settings' : err.message });
  }
});
router.put('/settings', protect, handleProfileUpdate);

module.exports = router;
