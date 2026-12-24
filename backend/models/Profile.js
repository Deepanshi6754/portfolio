const mongoose = require('mongoose');

const SocialLinkSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true },
    url: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const ProfileSchema = new mongoose.Schema(
  {
    singletonKey: {
      type: String,
      default: 'primary',
      unique: true,
    },
    name: { type: String, trim: true, default: 'Deepanshi Chouhan' },
    headline: { type: String, trim: true, default: 'MERN Stack Developer' },
    about: {
      type: String,
      trim: true,
      default:
        'Final-year B.Tech Computer Science and Engineering student at Geeta University (2023–2027), building full-stack web applications with React, Node.js, Express.js, and MongoDB.',
    },
    email: { type: String, trim: true, default: 'deepanshikalkhandya@gmail.com' },
    phone: { type: String, trim: true, default: '+91 7017874148' },
    location: { type: String, trim: true, default: 'Shamli, Uttar Pradesh, India' },
    githubUrl: { type: String, trim: true, default: 'https://github.com/Deepanshi6754' },
    linkedinUrl: {
      type: String,
      trim: true,
      default: 'https://www.linkedin.com/in/deepanshichouhan/',
    },
    resumeUrl: { type: String, trim: true, default: '/Deepanshi_Chouhan_Resume.pdf' },
    profileImage: { type: String, trim: true, default: '/profile.png' },
    availability: { type: String, trim: true, default: 'Open for Full Stack / MERN Roles' },
    siteTitle: {
      type: String,
      trim: true,
      default: 'Deepanshi Chouhan | MERN Stack & Full Stack Developer',
    },
    metaDescription: {
      type: String,
      trim: true,
      default:
        'Deepanshi Chouhan — MERN Stack Developer and final-year B.Tech CSE student at Geeta University (2023–2027).',
    },
    socialLinks: {
      type: [SocialLinkSchema],
      default: [],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Profile', ProfileSchema);
