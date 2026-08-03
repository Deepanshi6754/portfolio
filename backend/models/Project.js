const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  technologies: {
    type: [String],
    required: true
  },
  image: {
    type: String,
    required: true
  },
  githubUrl: {
    type: String,
    default: '#'
  },
  liveUrl: {
    type: String,
    default: '#'
  },
  featured: {
    type: Boolean,
    default: false
  }
});

module.exports = mongoose.model('Project', ProjectSchema);
