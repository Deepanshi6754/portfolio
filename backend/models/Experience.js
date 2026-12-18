const mongoose = require('mongoose');

const ExperienceSchema = new mongoose.Schema({
  role: {
    type: String,
    required: true
  },
  company: {
    type: String,
    required: true
  },
  duration: {
    type: String,
    required: true
  },
  type: {
    type: String,
    required: true,
    enum: ['Internship', 'Training', 'Industrial Training', 'Education', 'Job']
  },
  description: {
    type: [String],
    required: true
  }
});

module.exports = mongoose.model('Experience', ExperienceSchema);
