import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, Search } from 'lucide-react';
import { adminApi } from './adminApi';

const RESOURCE_CONFIGS = {
  projects: {
    endpoint: 'projects',
    singular: 'Project',
    searchKeys: ['title', 'category', 'description'],
    fields: [
      { name: 'title', label: 'Project Title', type: 'text', required: true, span: 2 },
      { name: 'category', label: 'Category', type: 'text', placeholder: 'e.g. MERN E-Commerce' },
      { name: 'role', label: 'Role', type: 'text', placeholder: 'Full Stack Developer' },
      { name: 'description', label: 'Description', type: 'textarea', required: true, span: 2 },
      {
        name: 'technologies',
        label: 'Technologies (comma-separated)',
        type: 'csv',
        required: true,
        span: 2,
        placeholder: 'React, Node.js, Express.js, MongoDB',
      },
      {
        name: 'highlights',
        label: 'Key Features (one per line)',
        type: 'lines',
        span: 2,
      },
      {
        name: 'architecture',
        label: 'Architecture Notes (one per line)',
        type: 'lines',
        span: 2,
      },
      { name: 'image', label: 'Image Path or URL', type: 'text', placeholder: '/projects/zenith.png' },
      { name: 'order', label: 'Display Order', type: 'number', placeholder: '0' },
      { name: 'githubUrl', label: 'GitHub Repository URL', type: 'text', placeholder: 'https://github.com/...' },
      { name: 'liveUrl', label: 'Live Demo URL (optional)', type: 'text', placeholder: 'https://...' },
      { name: 'featured', label: 'Featured Project', type: 'checkbox' },
    ],
    columns: [
      { key: 'order', label: '#' },
      { key: 'title', label: 'Title' },
      { key: 'category', label: 'Category' },
      { key: 'technologies', label: 'Tech Stack', format: (v) => (Array.isArray(v) ? v.slice(0, 4).join(', ') : '') },
      { key: 'liveUrl', label: 'Demo', format: (v) => (v && v !== '#' ? 'Live' : 'Repo Only') },
    ],
  },
  skills: {
    endpoint: 'skills',
    singular: 'Skill',
    searchKeys: ['name', 'category'],
    filterField: 'category',
    filterOptions: ['Frontend', 'Backend', 'Database', 'Programming', 'Tools', 'Additional'],
    fields: [
      { name: 'name', label: 'Skill Name', type: 'text', required: true },
      {
        name: 'category',
        label: 'Category',
        type: 'select',
        required: true,
        options: ['Frontend', 'Backend', 'Database', 'Programming', 'Tools', 'Additional'],
      },
      { name: 'percentage', label: 'Proficiency (0–100)', type: 'number', required: true, placeholder: '80' },
      { name: 'icon', label: 'Icon Key', type: 'text', required: true, placeholder: 'react' },
    ],
    columns: [
      { key: 'name', label: 'Name' },
      { key: 'category', label: 'Category' },
      { key: 'percentage', label: 'Level', format: (v) => `${v ?? 0}%` },
      { key: 'icon', label: 'Icon' },
    ],
  },
  experiences: {
    endpoint: 'experiences',
    singular: 'Experience',
    searchKeys: ['role', 'company', 'type'],
    fields: [
      { name: 'role', label: 'Role / Training Title', type: 'text', required: true },
      { name: 'company', label: 'Organization', type: 'text', required: true },
      { name: 'duration', label: 'Duration', type: 'text', required: true, placeholder: 'June 2025 – July 2025' },
      {
        name: 'type',
        label: 'Type',
        type: 'select',
        required: true,
        options: ['Internship', 'Training', 'Industrial Training', 'Education', 'Job'],
      },
      {
        name: 'description',
        label: 'Description Bullets (one per line)',
        type: 'lines',
        required: true,
        span: 2,
      },
    ],
    columns: [
      { key: 'role', label: 'Role' },
      { key: 'company', label: 'Organization' },
      { key: 'type', label: 'Type' },
      { key: 'duration', label: 'Duration' },
    ],
  },
  certifications: {
    endpoint: 'certifications',
    singular: 'Certification',
    searchKeys: ['title', 'issuer'],
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true, span: 2 },
      { name: 'issuer', label: 'Issuing Organization', type: 'text', required: true },
      { name: 'date', label: 'Date / Year', type: 'text', required: true, placeholder: '2025' },
      { name: 'image', label: 'Image Path', type: 'text', required: true, placeholder: '/images/nptel.jpg' },
      { name: 'verifyUrl', label: 'Credential Verify URL', type: 'text', placeholder: 'https://...' },
    ],
    columns: [
      { key: 'title', label: 'Title' },
      { key: 'issuer', label: 'Issuer' },
      { key: 'date', label: 'Date' },
    ],
  },
  achievements: {
    endpoint: 'achievements',
    singular: 'Achievement',
    searchKeys: ['title', 'category', 'details'],
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'value', label: 'Highlight / Year', type: 'text', required: true, placeholder: 'Participant' },
      { name: 'category', label: 'Category', type: 'text', required: true, placeholder: 'Hackathons' },
      { name: 'icon', label: 'Icon Key', type: 'text', required: true, placeholder: 'hackathon' },
      { name: 'details', label: 'Details', type: 'textarea', required: true, span: 2 },
    ],
    columns: [
      { key: 'title', label: 'Title' },
      { key: 'value', label: 'Highlight' },
      { key: 'category', label: 'Category' },
    ],
  },
  services: {
    endpoint: 'services',
    singular: 'Service',
    searchKeys: ['title', 'description'],
    fields: [
      { name: 'title', label: 'Service Title', type: 'text', required: true },
      { name: 'icon', label: 'Icon Key', type: 'text', required: true, placeholder: 'frontend' },
      { name: 'description', label: 'Description', type: 'textarea', required: true, span: 2 },
    ],
    columns: [
      { key: 'title', label: 'Title' },
      { key: 'description', label: 'Description' },
      { key: 'icon', label: 'Icon' },
    ],
  },
};

function toFormValues(config, item) {
  const values = {};
  for (const field of config.fields) {
    const raw = item ? item[field.name] : undefined;
    if (field.type === 'csv') {
      values[field.name] = Array.isArray(raw) ? raw.join(', ') : '';
    } else if (field.type === 'lines') {
      values[field.name] = Array.isArray(raw) ? raw.join('\n') : '';
    } else if (field.type === 'checkbox') {
      values[field.name] = Boolean(raw);
    } else if (field.type === 'select') {
      values[field.name] = raw || field.options[0];
    } else if (field.type === 'number') {
      values[field.name] = raw !== undefined && raw !== null ? String(raw) : field.name === 'percentage' ? '80' : '0';
    } else {
      values[field.name] = raw ?? '';
    }
  }
  return values;
}

function toPayload(config, form) {
  const payload = {};
  for (const field of config.fields) {
    const raw = form[field.name];
    if (field.type === 'csv') {
      payload[field.name] = String(raw || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    } else if (field.type === 'lines') {
      payload[field.name] = String(raw || '')
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);
    } else if (field.type === 'number') {
      payload[field.name] = raw === '' ? 0 : Number(raw);
    } else if (field.type === 'checkbox') {
      payload[field.name] = Boolean(raw);
    } else {
      payload[field.name] = String(raw || '').trim();
    }
  }
  return payload;
}

const AdminResourcePage = ({ resourceKey, onToast }) => {
  const config = RESOURCE_CONFIGS[resourceKey];
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [filterVal, setFilterVal] = useState('All');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');

  const [confirmDelete, setConfirmDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let active = true;
    adminApi
      .list(config.endpoint)
      .then((data) => {
        if (active) setItems(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        if (active) setError(err.message || `Failed to load ${config.endpoint}.`);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [config.endpoint]);

  const openCreate = () => {
    setEditingItem(null);
    setForm(toFormValues(config, null));
    setFormError('');
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingItem(item);
    setForm(toFormValues(config, item));
    setFormError('');
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFormError('');
    try {
      const payload = toPayload(config, form);
      if (editingItem?._id) {
        const updated = await adminApi.update(config.endpoint, editingItem._id, payload);
        setItems((prev) => prev.map((it) => (it._id === editingItem._id ? updated : it)));
        onToast(`${config.singular} updated.`, 'success');
      } else {
        const created = await adminApi.create(config.endpoint, payload);
        setItems((prev) => [...prev, created]);
        onToast(`${config.singular} created.`, 'success');
      }
      setModalOpen(false);
    } catch (err) {
      setFormError(err.message || `Failed to save ${config.singular.toLowerCase()}.`);
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!confirmDelete) return;
    setDeleting(true);
    try {
      await adminApi.remove(config.endpoint, confirmDelete._id);
      setItems((prev) => prev.filter((it) => it._id !== confirmDelete._id));
      setConfirmDelete(null);
      onToast(`${config.singular} deleted.`, 'success');
    } catch (err) {
      onToast(err.message || `Failed to delete ${config.singular.toLowerCase()}.`, 'error');
    } finally {
      setDeleting(false);
    }
  };

  const filtered = items.filter((item) => {
    if (config.filterField && filterVal !== 'All' && item[config.filterField] !== filterVal) {
      return false;
    }
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return config.searchKeys.some((k) => String(item[k] || '').toLowerCase().includes(q));
  });

  return (
    <div className="admin-panel">
      <div className="admin-toolbar">
        <div className="admin-search-wrap">
          <Search size={15} className="admin-search-icon" aria-hidden="true" />
          <input
            type="search"
            className="admin-input"
            placeholder={`Search ${config.endpoint}...`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
          {config.filterOptions && (
            <select
              className="admin-select"
              style={{ width: 'auto' }}
              value={filterVal}
              onChange={(e) => setFilterVal(e.target.value)}
              aria-label={`Filter ${config.endpoint}`}
            >
              <option value="All">All Categories</option>
              {config.filterOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          )}
          <button type="button" className="admin-btn admin-btn-primary" onClick={openCreate}>
            <Plus size={15} /> Add {config.singular}
          </button>
        </div>
      </div>

      {error && (
        <div className="admin-alert" role="alert">
          {error}
        </div>
      )}

      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div className="admin-skeleton" />
          <div className="admin-skeleton" />
          <div className="admin-skeleton" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="admin-empty">
          {items.length === 0
            ? `No ${config.endpoint} found in MongoDB. Click "Add ${config.singular}" to create one.`
            : 'No records match your current search or filter.'}
        </div>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                {config.columns.map((col) => (
                  <th key={col.key}>{col.label}</th>
                ))}
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item._id}>
                  {config.columns.map((col) => (
                    <td key={col.key}>
                      {col.format ? col.format(item[col.key], item) : String(item[col.key] ?? '—')}
                    </td>
                  ))}
                  <td>
                    <div className="admin-row-actions">
                      <button
                        type="button"
                        className="admin-btn admin-btn-sm"
                        onClick={() => openEdit(item)}
                      >
                        <Pencil size={13} /> Edit
                      </button>
                      <button
                        type="button"
                        className="admin-btn admin-btn-sm admin-btn-danger"
                        onClick={() => setConfirmDelete(item)}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modalOpen && (
        <div className="admin-modal-backdrop" role="dialog" aria-modal="true" aria-label={editingItem ? `Edit ${config.singular}` : `Add ${config.singular}`}>
          <div className="admin-modal">
            <h2 className="admin-panel-title" style={{ marginBottom: '1rem' }}>
              {editingItem ? `Edit ${config.singular}` : `Add New ${config.singular}`}
            </h2>

            {formError && (
              <div className="admin-alert" role="alert">
                {formError}
              </div>
            )}

            <form onSubmit={handleSave}>
              <div className="admin-form-grid">
                {config.fields.map((field) => (
                  <div
                    key={field.name}
                    className={`admin-field ${field.span === 2 ? 'admin-col-span-2' : ''}`}
                  >
                    {field.type === 'checkbox' ? (
                      <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                        <input
                          type="checkbox"
                          checked={Boolean(form[field.name])}
                          onChange={(e) => setForm((p) => ({ ...p, [field.name]: e.target.checked }))}
                        />
                        {field.label}
                      </label>
                    ) : (
                      <>
                        <label htmlFor={`field-${field.name}`}>{field.label}</label>
                        {field.type === 'textarea' || field.type === 'lines' ? (
                          <textarea
                            id={`field-${field.name}`}
                            className="admin-textarea"
                            required={field.required}
                            placeholder={field.placeholder}
                            value={form[field.name] ?? ''}
                            onChange={(e) => setForm((p) => ({ ...p, [field.name]: e.target.value }))}
                          />
                        ) : field.type === 'select' ? (
                          <select
                            id={`field-${field.name}`}
                            className="admin-select"
                            required={field.required}
                            value={form[field.name] ?? ''}
                            onChange={(e) => setForm((p) => ({ ...p, [field.name]: e.target.value }))}
                          >
                            {field.options.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <input
                            id={`field-${field.name}`}
                            type={field.type === 'csv' ? 'text' : field.type}
                            className="admin-input"
                            required={field.required}
                            placeholder={field.placeholder}
                            value={form[field.name] ?? ''}
                            onChange={(e) => setForm((p) => ({ ...p, [field.name]: e.target.value }))}
                          />
                        )}
                      </>
                    )}
                  </div>
                ))}
              </div>

              <div className="admin-modal-foot">
                <button type="button" className="admin-btn" onClick={() => setModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="admin-btn admin-btn-primary" disabled={saving}>
                  {saving ? 'Saving...' : editingItem ? 'Save Changes' : `Create ${config.singular}`}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {confirmDelete && (
        <div className="admin-modal-backdrop" role="dialog" aria-modal="true" aria-label={`Confirm delete ${config.singular}`}>
          <div className="admin-modal admin-modal-sm">
            <h2 className="admin-panel-title" style={{ marginBottom: '0.5rem' }}>
              Delete {config.singular}?
            </h2>
            <p style={{ fontSize: '0.9rem', color: '#B8C2D2' }}>
              Are you sure you want to delete{' '}
              <strong>{confirmDelete.title || confirmDelete.name || confirmDelete.role}</strong>?
            </p>
            <div className="admin-modal-foot">
              <button type="button" className="admin-btn" onClick={() => setConfirmDelete(null)}>
                Cancel
              </button>
              <button
                type="button"
                className="admin-btn admin-btn-primary"
                disabled={deleting}
                onClick={handleConfirmDelete}
              >
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminResourcePage;
