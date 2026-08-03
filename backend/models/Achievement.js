const mongoose = require('mongoose');

const AchievementSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  value: {
    type: String,
    required: true // e.g. "500+", "1st Rank", etc.
  },
  details: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true // e.g. "Coding", "Hackathons", "Academic"
  },
  icon: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model('Achievement', AchievementSchema);
