import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { Github, Linkedin, Instagram } from './BrandIcons';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [alertMsg, setAlertMsg] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setStatus('error');
      setAlertMsg('Please fill in all fields before sending.');
      return;
    }
    setStatus('sending');
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const response = await fetch(`${apiUrl}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      if (response.ok) {
        setStatus('success');
        setAlertMsg(data.message || 'Message sent successfully! I\'ll get back to you soon. 🎉');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
        setAlertMsg(data.message || 'Failed to send message. Please try again.');
      }
    } catch (err) {
      setStatus('error');
      setAlertMsg('Could not connect to the server. Please email me directly at deepanshikalkhanday@gmail.com');
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-subtitle">Get in touch</span>
          <h2 className="section-title">Contact Me</h2>
        </div>

        <div className="contact-grid">
          {/* Info Card */}
          <div className="contact-info-panel glass-panel reveal">
            <div className="contact-info-intro">
              <h3>Let's collaborate!</h3>
              <p>
                Have an exciting project idea, a job opportunity, or just want to say hi? Drop me a message and I will get back to you as soon as possible.
              </p>
            </div>

            <div className="contact-methods">
              <div className="contact-method-item">
                <div className="contact-method-icon"><Mail size={20} /></div>
                <div className="contact-method-details">
                  <h4>Email</h4>
                  <p>deepanshikalkhanday@gmail.com</p>
                </div>
              </div>

              <div className="contact-method-item">
                <div className="contact-method-icon"><Phone size={20} /></div>
                <div className="contact-method-details">
                  <h4>Phone</h4>
                  <p>+91 7017874148</p>
                </div>
              </div>

              <div className="contact-method-item">
                <div className="contact-method-icon"><MapPin size={20} /></div>
                <div className="contact-method-details">
                  <h4>Location</h4>
                  <p>Shamli, Uttar Pradesh, India</p>
                </div>
              </div>
            </div>

            <div className="contact-social-section">
              <h4>Find me on</h4>
              <div className="contact-social-links">
                <a
                  href="https://github.com/Deepanshi6754"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-circle-btn"
                  aria-label="GitHub"
                >
                  <Github size={18} />
                </a>

                <a
                  href="https://www.linkedin.com/in/deepanshichouhan/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-circle-btn"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>

                <a
                  href="mailto:deepanshikalkhanday@gmail.com"
                  className="social-circle-btn"
                  aria-label="Email"
                >
                  <Mail size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* Form Card */}
          <div className="contact-form-panel glass-panel reveal reveal-delay-2">
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input id="name" type="text" name="name" value={formData.name} onChange={handleChange} className="form-input" placeholder="John Doe" required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input id="email" type="email" name="email" value={formData.email} onChange={handleChange} className="form-input" placeholder="john@example.com" required />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input id="subject" type="text" name="subject" value={formData.subject} onChange={handleChange} className="form-input" placeholder="Job opportunity / Project collaboration" required />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" value={formData.message} onChange={handleChange} className="form-input" rows="5" placeholder="Hi Deepanshi, I'd love to discuss..." required></textarea>
              </div>

              {status === 'success' && (
                <div className="contact-alert contact-alert-success">
                  <CheckCircle2 size={20} /><span>{alertMsg}</span>
                </div>
              )}
              {status === 'error' && (
                <div className="contact-alert contact-alert-error">
                  <AlertCircle size={20} /><span>{alertMsg}</span>
                </div>
              )}

              <button
                type="submit"
                id="contact-send-btn"
                className="btn btn-primary"
                disabled={status === 'sending'}
                style={{ width: 'fit-content', alignSelf: 'flex-end' }}
              >
                {status === 'sending' ? 'Sending...' : 'Send Message'} <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
