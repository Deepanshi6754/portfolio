const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  category: {
    type: String,
    default: 'Full Stack MERN',
    trim: true,
  },
  role: {
    type: String,
    default: 'Full Stack Developer',
    trim: true,
  },
  description: {
    type: String,
    required: true,
    trim: true,
  },
  technologies: {
    type: [String],
    required: true,
    default: [],
  },
  highlights: {
    type: [String],
    default: [],
  },
  architecture: {
    type: [String],
    default: [],
  },
  image: {
    type: String,
    default: '',
    trim: true,
  },
  githubUrl: {
    type: String,
    default: '#',
    trim: true,
  },
  liveUrl: {
    type: String,
    default: '',
    trim: true,
  },
  featured: {
    type: Boolean,
    default: false,
  },
  order: {
    type: Number,
    default: 0,
  },
}, { timestamps: true });

module.exports = mongoose.model('Project', ProjectSchema);
