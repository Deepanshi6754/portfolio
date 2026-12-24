import { useState, useEffect } from 'react';
import { Search, MailOpen, Mail, Trash2 } from 'lucide-react';
import { adminApi } from './adminApi';

const AdminMessages = ({ onUnreadChange, onToast }) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all'); // all | unread | read
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [busyId, setBusyId] = useState('');

  useEffect(() => {
    let active = true;
    adminApi
      .getContacts()
      .then((data) => {
        if (!active) return;
        const list = Array.isArray(data) ? data : [];
        setMessages(list);
        onUnreadChange(list.filter((m) => !m.read).length);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Failed to load messages.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [onUnreadChange]);

  const handleToggleRead = async (msg) => {
    setBusyId(msg._id);
    try {
      const updated = await adminApi.setContactRead(msg._id, !msg.read);
      setMessages((prev) => {
        const next = prev.map((item) => (item._id === msg._id ? updated : item));
        onUnreadChange(next.filter((m) => !m.read).length);
        return next;
      });
      onToast(updated.read ? 'Marked as read.' : 'Marked as unread.', 'success');
    } catch (err) {
      onToast(err.message || 'Failed to update message status.', 'error');
    } finally {
      setBusyId('');
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete) return;
    setBusyId(confirmDelete._id);
    try {
      await adminApi.deleteContact(confirmDelete._id);
      setMessages((prev) => {
        const next = prev.filter((item) => item._id !== confirmDelete._id);
        onUnreadChange(next.filter((m) => !m.read).length);
        return next;
      });
      setConfirmDelete(null);
      onToast('Message deleted.', 'success');
    } catch (err) {
      onToast(err.message || 'Failed to delete message.', 'error');
    } finally {
      setBusyId('');
    }
  };

  const filtered = messages.filter((msg) => {
    if (filter === 'unread' && msg.read) return false;
    if (filter === 'read' && !msg.read) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      (msg.name || '').toLowerCase().includes(q) ||
      (msg.email || '').toLowerCase().includes(q) ||
      (msg.subject || '').toLowerCase().includes(q) ||
      (msg.message || '').toLowerCase().includes(q)
    );
  });

  return (
    <div className="admin-panel">
      <div className="admin-toolbar">
        <div className="admin-search-wrap">
          <Search size={15} className="admin-search-icon" aria-hidden="true" />
          <input
            type="search"
            className="admin-input"
            placeholder="Search messages..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search contact messages"
          />
        </div>

        <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
          {['all', 'unread', 'read'].map((f) => (
            <button
              key={f}
              type="button"
              className={`admin-btn admin-btn-sm ${filter === f ? 'admin-btn-primary' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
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
          {messages.length === 0
            ? 'Your inbox is empty. Messages submitted from the portfolio contact form will appear here.'
            : 'No messages match the current search or filter.'}
        </div>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Status</th>
                <th>Sender</th>
                <th>Subject &amp; Message</th>
                <th>Received</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((msg) => (
                <tr key={msg._id} className={msg.read ? '' : 'is-unread'}>
                  <td>
                    <span className={`admin-pill ${msg.read ? 'is-ok' : 'is-unread'}`}>
                      {msg.read ? 'Read' : 'Unread'}
                    </span>
                  </td>
                  <td>
                    <div style={{ fontWeight: 600 }}>{msg.name}</div>
                    <div style={{ fontSize: '0.8rem', color: '#9A978F' }}>{msg.email}</div>
                  </td>
                  <td style={{ maxWidth: '380px' }}>
                    <div style={{ fontWeight: 600, marginBottom: '0.2rem' }}>{msg.subject}</div>
                    <div style={{ fontSize: '0.84rem', color: '#C8C4BC', whiteSpace: 'pre-wrap' }}>
                      {msg.message}
                    </div>
                  </td>
                  <td style={{ whiteSpace: 'nowrap', fontSize: '0.8rem', color: '#9A978F' }}>
                    {msg.createdAt ? new Date(msg.createdAt).toLocaleString() : '—'}
                  </td>
                  <td>
                    <div className="admin-row-actions">
                      <button
                        type="button"
                        className="admin-btn admin-btn-sm"
                        disabled={busyId === msg._id}
                        onClick={() => handleToggleRead(msg)}
                      >
                        {msg.read ? <Mail size={13} /> : <MailOpen size={13} />}
                        {msg.read ? 'Mark Unread' : 'Mark Read'}
                      </button>
                      <button
                        type="button"
                        className="admin-btn admin-btn-sm admin-btn-danger"
                        disabled={busyId === msg._id}
                        onClick={() => setConfirmDelete(msg)}
                        aria-label={`Delete message from ${msg.name}`}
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

      {confirmDelete && (
        <div className="admin-modal-backdrop" role="dialog" aria-modal="true" aria-label="Confirm delete message">
          <div className="admin-modal admin-modal-sm">
            <h2 className="admin-panel-title" style={{ marginBottom: '0.5rem' }}>
              Delete message?
            </h2>
            <p style={{ fontSize: '0.9rem', color: '#B8C2D2' }}>
              Permanently remove the message from <strong>{confirmDelete.name}</strong> ({confirmDelete.subject})?
            </p>
            <div className="admin-modal-foot">
              <button type="button" className="admin-btn" onClick={() => setConfirmDelete(null)}>
                Cancel
              </button>
              <button
                type="button"
                className="admin-btn admin-btn-primary"
                disabled={busyId === confirmDelete._id}
                onClick={handleDelete}
              >
                {busyId === confirmDelete._id ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminMessages;
