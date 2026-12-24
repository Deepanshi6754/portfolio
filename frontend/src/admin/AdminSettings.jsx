import { useState, useEffect } from 'react';
import { Save, Plus, Trash2 } from 'lucide-react';
import { adminApi } from './adminApi';

const EMPTY_FORM = {
  name: '',
  headline: '',
  about: '',
  email: '',
  phone: '',
  location: '',
  githubUrl: '',
  linkedinUrl: '',
  resumeUrl: '',
  profileImage: '',
  availability: '',
  siteTitle: '',
  metaDescription: '',
  socialLinks: [],
};

const AdminSettings = ({ onToast }) => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    adminApi
      .getProfile()
      .then((data) => {
        if (!active || !data) return;
        setForm({
          name: data.name || '',
          headline: data.headline || '',
          about: data.about || '',
          email: data.email || '',
          phone: data.phone || '',
          location: data.location || '',
          githubUrl: data.githubUrl || '',
          linkedinUrl: data.linkedinUrl || '',
          resumeUrl: data.resumeUrl || '',
          profileImage: data.profileImage || '',
          availability: data.availability || '',
          siteTitle: data.siteTitle || '',
          metaDescription: data.metaDescription || '',
          socialLinks: Array.isArray(data.socialLinks) ? data.socialLinks : [],
        });
      })
      .catch((err) => {
        if (active) setError(err.message || 'Failed to load profile settings.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const addSocialLink = () => {
    setForm((prev) => ({
      ...prev,
      socialLinks: [...prev.socialLinks, { label: '', url: '' }],
    }));
  };

  const updateSocialLink = (idx, key, value) => {
    setForm((prev) => ({
      ...prev,
      socialLinks: prev.socialLinks.map((item, i) =>
        i === idx ? { ...item, [key]: value } : item
      ),
    }));
  };

  const removeSocialLink = (idx) => {
    setForm((prev) => ({
      ...prev,
      socialLinks: prev.socialLinks.filter((_, i) => i !== idx),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      await adminApi.updateProfile(form);
      onToast('Profile & website settings saved.', 'success');
    } catch (err) {
      setError(err.message || 'Failed to save settings.');
      onToast(err.message || 'Failed to save settings.', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="admin-panel" style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
        <div className="admin-skeleton" />
        <div className="admin-skeleton" />
        <div className="admin-skeleton" />
      </div>
    );
  }

  return (
    <form className="admin-panel" onSubmit={handleSubmit}>
      <div className="admin-panel-head">
        <h2 className="admin-panel-title">Profile &amp; Website Settings</h2>
        <button type="submit" className="admin-btn admin-btn-primary" disabled={saving}>
          <Save size={15} /> {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </div>

      {error && (
        <div className="admin-alert" role="alert">
          {error}
        </div>
      )}

      <div className="admin-form-grid">
        <div className="admin-field">
          <label htmlFor="set-name">Full Name</label>
          <input
            id="set-name"
            type="text"
            className="admin-input"
            value={form.name}
            onChange={(e) => updateField('name', e.target.value)}
          />
        </div>

        <div className="admin-field">
          <label htmlFor="set-headline">Professional Headline</label>
          <input
            id="set-headline"
            type="text"
            className="admin-input"
            value={form.headline}
            onChange={(e) => updateField('headline', e.target.value)}
          />
        </div>

        <div className="admin-field admin-col-span-2">
          <label htmlFor="set-about">About Description</label>
          <textarea
            id="set-about"
            className="admin-textarea"
            value={form.about}
            onChange={(e) => updateField('about', e.target.value)}
          />
        </div>

        <div className="admin-field">
          <label htmlFor="set-email">Email Address</label>
          <input
            id="set-email"
            type="email"
            className="admin-input"
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
          />
        </div>

        <div className="admin-field">
          <label htmlFor="set-phone">Phone</label>
          <input
            id="set-phone"
            type="text"
            className="admin-input"
            value={form.phone}
            onChange={(e) => updateField('phone', e.target.value)}
          />
        </div>

        <div className="admin-field">
          <label htmlFor="set-location">Location</label>
          <input
            id="set-location"
            type="text"
            className="admin-input"
            value={form.location}
            onChange={(e) => updateField('location', e.target.value)}
          />
        </div>

        <div className="admin-field">
          <label htmlFor="set-availability">Availability Label</label>
          <input
            id="set-availability"
            type="text"
            className="admin-input"
            value={form.availability}
            onChange={(e) => updateField('availability', e.target.value)}
          />
        </div>

        <div className="admin-field">
          <label htmlFor="set-github">GitHub URL</label>
          <input
            id="set-github"
            type="url"
            className="admin-input"
            value={form.githubUrl}
            onChange={(e) => updateField('githubUrl', e.target.value)}
          />
        </div>

        <div className="admin-field">
          <label htmlFor="set-linkedin">LinkedIn URL</label>
          <input
            id="set-linkedin"
            type="url"
            className="admin-input"
            value={form.linkedinUrl}
            onChange={(e) => updateField('linkedinUrl', e.target.value)}
          />
        </div>

        <div className="admin-field">
          <label htmlFor="set-resume">Resume URL / Path</label>
          <input
            id="set-resume"
            type="text"
            className="admin-input"
            value={form.resumeUrl}
            onChange={(e) => updateField('resumeUrl', e.target.value)}
          />
        </div>

        <div className="admin-field">
          <label htmlFor="set-profile-img">Profile Image Path</label>
          <input
            id="set-profile-img"
            type="text"
            className="admin-input"
            value={form.profileImage}
            onChange={(e) => updateField('profileImage', e.target.value)}
          />
        </div>

        <div className="admin-field admin-col-span-2">
          <label htmlFor="set-site-title">Website Title</label>
          <input
            id="set-site-title"
            type="text"
            className="admin-input"
            value={form.siteTitle}
            onChange={(e) => updateField('siteTitle', e.target.value)}
          />
        </div>

        <div className="admin-field admin-col-span-2">
          <label htmlFor="set-meta-desc">SEO Meta Description</label>
          <textarea
            id="set-meta-desc"
            className="admin-textarea"
            value={form.metaDescription}
            onChange={(e) => updateField('metaDescription', e.target.value)}
          />
        </div>

        <div className="admin-field admin-col-span-2">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <label>Additional Social Links</label>
            <button type="button" className="admin-btn admin-btn-sm" onClick={addSocialLink}>
              <Plus size={13} /> Add Link
            </button>
          </div>
          {form.socialLinks.map((link, idx) => (
            <div key={idx} style={{ display: 'grid', gridTemplateColumns: '1fr 2fr auto', gap: '0.5rem' }}>
              <input
                type="text"
                className="admin-input"
                placeholder="Label (e.g. X)"
                value={link.label}
                onChange={(e) => updateSocialLink(idx, 'label', e.target.value)}
              />
              <input
                type="url"
                className="admin-input"
                placeholder="https://..."
                value={link.url}
                onChange={(e) => updateSocialLink(idx, 'url', e.target.value)}
              />
              <button
                type="button"
                className="admin-btn admin-btn-danger"
                onClick={() => removeSocialLink(idx)}
                aria-label="Remove social link"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </form>
  );
};

export default AdminSettings;
