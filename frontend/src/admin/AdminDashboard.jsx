import { useState, useEffect } from 'react';
import {
  FolderKanban,
  Layers,
  Briefcase,
  Award,
  Trophy,
  Wrench,
  Mail,
  MailOpen,
  ArrowRight,
} from 'lucide-react';
import { adminApi } from './adminApi';

const STAT_CARDS = [
  { key: 'projects', label: 'Projects', icon: FolderKanban, path: '/admin/projects' },
  { key: 'skills', label: 'Skills', icon: Layers, path: '/admin/skills' },
  { key: 'experiences', label: 'Experience', icon: Briefcase, path: '/admin/experience' },
  { key: 'certifications', label: 'Certifications', icon: Award, path: '/admin/certifications' },
  { key: 'achievements', label: 'Achievements', icon: Trophy, path: '/admin/achievements' },
  { key: 'services', label: 'Services', icon: Wrench, path: '/admin/services' },
  { key: 'contacts', label: 'Total Messages', icon: MailOpen, path: '/admin/messages' },
  { key: 'unreadMessages', label: 'Unread Messages', icon: Mail, path: '/admin/messages', accent: true },
];

const AdminDashboard = ({ onNavigate, onUnreadChange, onToast }) => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    adminApi
      .getStats()
      .then((data) => {
        if (!active) return;
        setStats(data);
        if (typeof data?.counts?.unreadMessages === 'number') {
          onUnreadChange(data.counts.unreadMessages);
        }
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message || 'Failed to load dashboard statistics.');
        onToast(err.message || 'Failed to load dashboard statistics.', 'error');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [onUnreadChange, onToast]);

  return (
    <div>
      {error && (
        <div className="admin-alert" role="alert">
          {error}
        </div>
      )}

      <div className="admin-stats-grid">
        {STAT_CARDS.map((card) => {
          const Icon = card.icon;
          const value = stats?.counts?.[card.key] ?? 0;
          return (
            <button
              key={card.key}
              type="button"
              className={`admin-stat-card ${card.accent ? 'is-accent' : ''}`}
              onClick={() => onNavigate(card.path)}
            >
              <div className="admin-stat-head">
                <span>{card.label}</span>
                <Icon size={16} aria-hidden="true" />
              </div>
              {loading ? (
                <div className="admin-skeleton" style={{ width: '56px', height: '32px' }} />
              ) : (
                <div className="admin-stat-val">{value}</div>
              )}
            </button>
          );
        })}
      </div>

      <div className="admin-grid-2">
        <section className="admin-panel">
          <div className="admin-panel-head">
            <h2 className="admin-panel-title">Recent Contact Messages</h2>
            <button
              type="button"
              className="admin-btn admin-btn-sm"
              onClick={() => onNavigate('/admin/messages')}
            >
              Open Inbox <ArrowRight size={13} />
            </button>
          </div>

          {loading ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="admin-skeleton" />
              <div className="admin-skeleton" />
              <div className="admin-skeleton" />
            </div>
          ) : !stats?.recentMessages?.length ? (
            <div className="admin-empty">No contact messages yet.</div>
          ) : (
            <div>
              {stats.recentMessages.map((msg) => (
                <div key={msg._id} className="admin-recent-item">
                  <div style={{ minWidth: 0 }}>
                    <div className="admin-recent-title">{msg.subject}</div>
                    <div className="admin-recent-meta">
                      {msg.name} · {msg.email}
                    </div>
                  </div>
                  <span className={`admin-pill ${msg.read ? 'is-ok' : 'is-unread'}`}>
                    {msg.read ? 'Read' : 'Unread'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="admin-panel">
          <div className="admin-panel-head">
            <h2 className="admin-panel-title">Projects in Database</h2>
            <button
              type="button"
              className="admin-btn admin-btn-sm"
              onClick={() => onNavigate('/admin/projects')}
            >
              Manage Projects <ArrowRight size={13} />
            </button>
          </div>

          {loading ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="admin-skeleton" />
              <div className="admin-skeleton" />
              <div className="admin-skeleton" />
            </div>
          ) : !stats?.recentProjects?.length ? (
            <div className="admin-empty">
              No projects stored in MongoDB yet. Add your first project in the Projects tab.
            </div>
          ) : (
            <div>
              {stats.recentProjects.map((proj) => (
                <div key={proj._id} className="admin-recent-item">
                  <div style={{ minWidth: 0 }}>
                    <div className="admin-recent-title">{proj.title}</div>
                    <div className="admin-recent-meta">
                      {Array.isArray(proj.technologies) ? proj.technologies.slice(0, 4).join(' · ') : ''}
                    </div>
                  </div>
                  {proj.liveUrl && proj.liveUrl !== '#' ? (
                    <span className="admin-pill is-ok">Live</span>
                  ) : (
                    <span className="admin-pill">Repo Only</span>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default AdminDashboard;
