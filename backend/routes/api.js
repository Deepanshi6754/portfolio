const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

const Project = require('../models/Project');
const Skill = require('../models/Skill');
const Certification = require('../models/Certification');
const Experience = require('../models/Experience');
const Achievement = require('../models/Achievement');
const Service = require('../models/Service');
const Contact = require('../models/Contact');

// ==========================================
// 1. PROJECTS CRUD
// ==========================================

// @route   GET /api/projects
// @desc    Get all projects
router.get('/projects', async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   POST /api/projects
// @desc    Create a project
// @access  Private
router.post('/projects', protect, async (req, res) => {
  try {
    const project = new Project(req.body);
    const saved = await project.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// @route   PUT /api/projects/:id
// @desc    Update a project
// @access  Private
router.put('/projects/:id', protect, async (req, res) => {
  try {
    const updated = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ message: 'Project not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// @route   DELETE /api/projects/:id
// @desc    Delete a project
// @access  Private
router.delete('/projects/:id', protect, async (req, res) => {
  try {
    const deleted = await Project.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Project not found' });
    res.json({ message: 'Project deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// ==========================================
// 2. SKILLS CRUD
// ==========================================

// @route   GET /api/skills
// @desc    Get all skills
router.get('/skills', async (req, res) => {
  try {
    const skills = await Skill.find();
    res.json(skills);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   POST /api/skills
// @desc    Create a skill
// @access  Private
router.post('/skills', protect, async (req, res) => {
  try {
    const skill = new Skill(req.body);
    const saved = await skill.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// @route   PUT /api/skills/:id
// @desc    Update a skill
// @access  Private
router.put('/skills/:id', protect, async (req, res) => {
  try {
    const updated = await Skill.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ message: 'Skill not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// @route   DELETE /api/skills/:id
// @desc    Delete a skill
// @access  Private
router.delete('/skills/:id', protect, async (req, res) => {
  try {
    const deleted = await Skill.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Skill not found' });
    res.json({ message: 'Skill deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// ==========================================
// 3. CERTIFICATIONS CRUD
// ==========================================

// @route   GET /api/certifications
// @desc    Get all certifications
router.get('/certifications', async (req, res) => {
  try {
    const certifications = await Certification.find();
    res.json(certifications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   POST /api/certifications
// @desc    Create a certification
// @access  Private
router.post('/certifications', protect, async (req, res) => {
  try {
    const cert = new Certification(req.body);
    const saved = await cert.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// @route   PUT /api/certifications/:id
// @desc    Update a certification
// @access  Private
router.put('/certifications/:id', protect, async (req, res) => {
  try {
    const updated = await Certification.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ message: 'Certification not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// @route   DELETE /api/certifications/:id
// @desc    Delete a certification
// @access  Private
router.delete('/certifications/:id', protect, async (req, res) => {
  try {
    const deleted = await Certification.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Certification not found' });
    res.json({ message: 'Certification deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// ==========================================
// 4. EXPERIENCES CRUD
// ==========================================

// @route   GET /api/experiences
// @desc    Get all experiences
router.get('/experiences', async (req, res) => {
  try {
    const experiences = await Experience.find();
    res.json(experiences);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   POST /api/experiences
// @desc    Create an experience
// @access  Private
router.post('/experiences', protect, async (req, res) => {
  try {
    const exp = new Experience(req.body);
    const saved = await exp.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// @route   PUT /api/experiences/:id
// @desc    Update an experience
// @access  Private
router.put('/experiences/:id', protect, async (req, res) => {
  try {
    const updated = await Experience.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ message: 'Experience not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// @route   DELETE /api/experiences/:id
// @desc    Delete an experience
// @access  Private
router.delete('/experiences/:id', protect, async (req, res) => {
  try {
    const deleted = await Experience.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Experience not found' });
    res.json({ message: 'Experience deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// ==========================================
// 5. ACHIEVEMENTS CRUD
// ==========================================

// @route   GET /api/achievements
// @desc    Get all achievements
router.get('/achievements', async (req, res) => {
  try {
    const achievements = await Achievement.find();
    res.json(achievements);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   POST /api/achievements
// @desc    Create an achievement
// @access  Private
router.post('/achievements', protect, async (req, res) => {
  try {
    const ach = new Achievement(req.body);
    const saved = await ach.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// @route   PUT /api/achievements/:id
// @desc    Update an achievement
// @access  Private
router.put('/achievements/:id', protect, async (req, res) => {
  try {
    const updated = await Achievement.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ message: 'Achievement not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// @route   DELETE /api/achievements/:id
// @desc    Delete an achievement
// @access  Private
router.delete('/achievements/:id', protect, async (req, res) => {
  try {
    const deleted = await Achievement.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Achievement not found' });
    res.json({ message: 'Achievement deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// ==========================================
// 6. SERVICES CRUD
// ==========================================

// @route   GET /api/services
// @desc    Get all services
router.get('/services', async (req, res) => {
  try {
    const services = await Service.find();
    res.json(services);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   POST /api/services
// @desc    Create a service
// @access  Private
router.post('/services', protect, async (req, res) => {
  try {
    const service = new Service(req.body);
    const saved = await service.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// @route   PUT /api/services/:id
// @desc    Update a service
// @access  Private
router.put('/services/:id', protect, async (req, res) => {
  try {
    const updated = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ message: 'Service not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// @route   DELETE /api/services/:id
// @desc    Delete a service
// @access  Private
router.delete('/services/:id', protect, async (req, res) => {
  try {
    const deleted = await Service.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Service not found' });
    res.json({ message: 'Service deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// ==========================================
// 7. CONTACT MESSAGES (PUBLIC SUBMIT & ADMIN CRUD)
// ==========================================

// @route   POST /api/contact
// @desc    Create a contact submission
// @access  Public
router.post('/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const newContact = new Contact({
      name,
      email,
      subject,
      message
    });

    const savedContact = await newContact.save();

    // Trigger Email Notification (Nodemailer) in background if configured
    try {
      if (process.env.SMTP_HOST && process.env.SMTP_USER) {
        const nodemailer = require('nodemailer');
        
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port: process.env.SMTP_PORT || 587,
          secure: process.env.SMTP_SECURE === 'true',
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS
          }
        });

        const mailOptions = {
          from: `"${name}" <${email}>`,
          to: process.env.NOTIFICATION_EMAIL || process.env.SMTP_USER,
          subject: `Portfolio Contact: ${subject}`,
          text: `You have received a new contact form submission from your portfolio:\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
          html: `<p>You have received a new contact form submission from your portfolio:</p>
                 <p><strong>Name:</strong> ${name}</p>
                 <p><strong>Email:</strong> ${email}</p>
                 <p><strong>Subject:</strong> ${subject}</p>
                 <p><strong>Message:</strong></p>
                 <p>${message.replace(/\n/g, '<br>')}</p>`
        };

        transporter.sendMail(mailOptions).then(info => {
          console.log('Notification email sent: %s', info.messageId);
        }).catch(mailErr => {
          console.warn('Mail sending failed: ', mailErr.message);
        });
      }
    } catch (mailLoaderErr) {
      console.warn('Nodemailer failed to initialize: ', mailLoaderErr.message);
    }

    res.status(201).json({
      success: true,
      message: 'Message sent successfully! Thank you.',
      data: savedContact
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   GET /api/contacts
// @desc    Get all contact inquiries
// @access  Private
router.get('/contacts', protect, async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   DELETE /api/contacts/:id
// @desc    Delete a contact inquiry
// @access  Private
router.delete('/contacts/:id', protect, async (req, res) => {
  try {
    const deleted = await Contact.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Message not found' });
    res.json({ message: 'Message deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
