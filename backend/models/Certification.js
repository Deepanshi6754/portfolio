const mongoose = require('mongoose');

const CertificationSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  issuer: {
    type: String,
    required: true
  },
  date: {
    type: String,
    required: true
  },
  image: {
    type: String,
    required: true
  },
  verifyUrl: {
    type: String,
    default: '#'
  }
});

module.exports = mongoose.model('Certification', CertificationSchema);
