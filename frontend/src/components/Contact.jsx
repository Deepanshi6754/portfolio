import { useState, useEffect } from 'react';
import { ArrowUpRight, Check, CheckCircle2, AlertCircle, Copy, Send } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';
import { getApiBaseUrl } from '../config/api';

const EMAIL_ADDRESS = 'deepanshikalkhandya@gmail.com';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/deepanshikalkhandya@gmail.com';
const SUCCESS_MESSAGE =
  "Thank you! Your message has been sent successfully. I'll get back to you soon.";

const Contact = ({ profile }) => {
  const emailAddress = profile?.email || EMAIL_ADDRESS;
  const githubUrl = profile?.githubUrl || 'https://github.com/Deepanshi6754';
  const linkedinUrl = profile?.linkedinUrl || 'https://www.linkedin.com/in/deepanshichouhan/';
  const locationLabel = profile?.location || 'Shamli, Uttar Pradesh, India';
  const availabilityLabel = profile?.availability || 'Open for Opportunities';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '', // Spam honeypot
  });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);
  const [apiState, setApiState] = useState(() =>
    getApiBaseUrl() ? 'checking' : 'unconfigured'
  ); // checking | online | offline | unconfigured

  useEffect(() => {
    const apiUrl = getApiBaseUrl();
    if (!apiUrl) return undefined;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);

    fetch(`${apiUrl}/health`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.status === 'ok' && data.dbConnected) {
          setApiState('online');
        } else {
          setApiState('offline');
        }
      })
      .catch(() => {
        setApiState('offline');
      })
      .finally(() => {
        clearTimeout(timeoutId);
      });

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status === 'error') {
      setStatus('idle');
      setFeedback('');
    }
  };

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(emailAddress);
      } else {
        const tempInput = document.createElement('input');
        tempInput.value = emailAddress;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore if clipboard access is blocked
    }
  };

  const validateForm = () => {
    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (!name || !email || !subject || !message) {
      return 'Please complete all required fields before submitting.';
    }
    if (!EMAIL_REGEX.test(email)) {
      return 'Please enter a valid email address.';
    }
    if (message.length < 10) {
      return 'Please include a short message (at least 10 characters).';
    }
    if (name.length > 100 || email.length > 160 || subject.length > 200 || message.length > 3000) {
      return 'One or more fields exceed the maximum allowed character length.';
    }
    return null;
  };

  const saveCopyToBackendAsync = (payload) => {
    const apiUrl = getApiBaseUrl();
    if (!apiUrl) return;

    // Optional background copy to MongoDB; never blocks or gates FormSubmit email delivery
    fetch(`${apiUrl}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }).catch(() => {});
  };

  const sendViaFormSubmit = async (payload) => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    try {
      const res = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          name: payload.name,
          email: payload.email,
          subject: payload.subject,
          message: payload.message,
          _subject: 'Portfolio Contact – New Job Opportunity / Inquiry',
          _replyto: payload.email,
          _captcha: 'false',
          _template: 'table',
        }),
      });

      const data = await res.json().catch(() => ({}));
      const confirmed = res.ok && (data.success === true || data.success === 'true');

      return {
        ok: confirmed,
        message: data?.message || '',
      };
    } catch (err) {
      return {
        ok: false,
        message:
          err?.name === 'AbortError'
            ? 'Email request timed out. Please try again.'
            : 'Network error while sending your message. Please try again.',
      };
    } finally {
      clearTimeout(timeoutId);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    // Respect honeypot silently without sending email
    if (formData.website && formData.website.trim().length > 0) {
      setStatus('success');
      setFeedback(SUCCESS_MESSAGE);
      setFormData({ name: '', email: '', subject: '', message: '', website: '' });
      return;
    }

    const validationError = validateForm();
    if (validationError) {
      setStatus('error');
      setFeedback(validationError);
      return;
    }

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
      website: formData.website,
    };

    setStatus('sending');
    setFeedback('');

    // Fire optional backend MongoDB save in parallel without waiting for it
    saveCopyToBackendAsync(payload);

    // Primary and independent email delivery directly via FormSubmit
    const result = await sendViaFormSubmit(payload);

    if (result.ok) {
      setStatus('success');
      setFeedback(SUCCESS_MESSAGE);
      setFormData({ name: '', email: '', subject: '', message: '', website: '' });
      return;
    }

    setStatus('error');
    setFeedback(
      result.message ||
        `Unable to send your message right now. Please try again or email me directly at ${emailAddress}.`
    );
  };

  return (
    <section id="contact" className="contact-band">
      <div className="container">
        <div className="section-kicker-row reveal-item">
          <span className="section-kicker">
            <span className="section-kicker-num">06 //</span> Contact
          </span>
          <span className="section-kicker">{availabilityLabel}</span>
        </div>

        <div className="contact-layout">
          <div className="reveal-item">
            <h2 className="contact-headline">
              Have an idea? Let&apos;s build something <em>meaningful</em>.
            </h2>

            <p className="contact-sub">
              Whether you&apos;re hiring for a MERN Stack / Full Stack Developer role,
              planning a web product, or looking to collaborate, feel free to send a note.
            </p>

            <div className="contact-direct-list">
              <div className="contact-direct-row">
                <span className="contact-direct-label">Email</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <a href={`mailto:${emailAddress}`} className="contact-direct-value">
                    {emailAddress} <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="timeline-tag"
                    style={{
                      borderColor: 'var(--bg-navy-border)',
                      color: copied ? 'var(--accent)' : 'var(--ink-on-navy-muted)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                    }}
                    aria-label="Copy email address"
                  >
                    {copied ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                  <span className="sr-only" aria-live="polite">
                    {copied ? 'Email address copied to clipboard' : ''}
                  </span>
                </div>
              </div>

              <div className="contact-direct-row">
                <span className="contact-direct-label">GitHub</span>
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-direct-value"
                >
                  <Github size={15} aria-hidden="true" /> {githubUrl.replace(/^https?:\/\//i, '').replace(/\/$/, '')} <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>

              <div className="contact-direct-row">
                <span className="contact-direct-label">LinkedIn</span>
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-direct-value"
                >
                  <Linkedin size={15} aria-hidden="true" /> {linkedinUrl.replace(/^https?:\/\//i, '').replace(/\/$/, '')} <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>

              <div className="contact-direct-row">
                <span className="contact-direct-label">Location</span>
                <span className="contact-direct-value">{locationLabel}</span>
              </div>
            </div>
          </div>

          <div className="contact-form-box reveal-item">
            <div className="contact-form-header">
              <span>Direct Inquiry</span>
              <span>
                {apiState === 'online'
                  ? 'API & Database Ready'
                  : apiState === 'checking'
                  ? 'Checking API...'
                  : apiState === 'unconfigured'
                  ? 'Email Directly'
                  : 'API Unavailable'}
              </span>
            </div>

            <form onSubmit={handleSubmit} className="editorial-form" noValidate>
              {/* Spam honeypot field hidden from human users */}
              <div
                aria-hidden="true"
                style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}
              >
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={handleChange}
                />
              </div>

              <div className="form-split">
                <div className="field-group">
                  <label htmlFor="contact-name" className="field-label">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    className="field-input"
                    placeholder="Alex Morgan"
                    maxLength={100}
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="field-group">
                  <label htmlFor="contact-email" className="field-label">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    className="field-input"
                    placeholder="alex@company.com"
                    maxLength={160}
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="contact-subject" className="field-label">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  className="field-input"
                  placeholder="Full Stack Role / Project Collaboration"
                  maxLength={200}
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="field-group">
                <label htmlFor="contact-message" className="field-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  className="field-input"
                  placeholder="Share details about the opportunity or idea..."
                  maxLength={3000}
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              {status === 'success' && (
                <div className="form-feedback form-feedback--success" role="status">
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>{feedback}</span>
                </div>
              )}

              {status === 'error' && (
                <div className="form-feedback form-feedback--error" role="alert" style={{ flexWrap: 'wrap' }}>
                  <AlertCircle size={18} aria-hidden="true" />
                  <span>{feedback}</span>
                  <a
                    href={`mailto:${emailAddress}?subject=${encodeURIComponent(
                      formData.subject.trim() || 'Portfolio Inquiry'
                    )}&body=${encodeURIComponent(
                      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
                    )}`}
                    className="timeline-tag"
                    style={{ marginLeft: 'auto', color: 'var(--accent)', borderColor: 'var(--accent)' }}
                  >
                    Open Email App
                  </a>
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button
                  type="submit"
                  id="contact-submit-btn"
                  className="btn-editorial btn-editorial-primary"
                  disabled={status === 'sending'}
                >
                  {status === 'sending' ? 'Sending Message...' : 'Send Message'}{' '}
                  <Send size={15} aria-hidden="true" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
