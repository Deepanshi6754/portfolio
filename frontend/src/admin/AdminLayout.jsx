import { useState } from 'react';
import {
  LayoutDashboard,
  FolderKanban,
  Layers,
  Briefcase,
  Award,
  Trophy,
  Wrench,
  Mail,
  Settings,
  LogOut,
  Menu,
  X,
  ExternalLink,
} from 'lucide-react';
import { AtelierMonogram } from '../components/BrandIcons';

const NAV_ITEMS = [
  { path: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/admin/projects', label: 'Projects', icon: FolderKanban },
  { path: '/admin/skills', label: 'Skills', icon: Layers },
  { path: '/admin/experience', label: 'Experience', icon: Briefcase },
  { path: '/admin/certifications', label: 'Certifications', icon: Award },
  { path: '/admin/achievements', label: 'Achievements', icon: Trophy },
  { path: '/admin/services', label: 'Services', icon: Wrench },
  { path: '/admin/messages', label: 'Messages', icon: Mail, showUnread: true },
  { path: '/admin/settings', label: 'Settings', icon: Settings },
];

const AdminLayout = ({
  currentPath,
  admin,
  unreadCount = 0,
  onNavigate,
  onLogout,
  children,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const activeItem =
    NAV_ITEMS.find((item) => item.path === currentPath) || NAV_ITEMS[0];

  const handleNav = (path) => {
    setSidebarOpen(false);
    onNavigate(path);
  };

  return (
    <div className="admin-shell">
      <div
        className={`admin-sidebar-backdrop ${sidebarOpen ? 'is-open' : ''}`}
        onClick={() => setSidebarOpen(false)}
        aria-hidden="true"
      />

      <aside className={`admin-sidebar ${sidebarOpen ? 'is-open' : ''}`} aria-label="Admin navigation">
        <a
          href="/admin/dashboard"
          className="admin-brand"
          onClick={(e) => {
            e.preventDefault();
            handleNav('/admin/dashboard');
          }}
        >
          <AtelierMonogram size={28} />
          <div>
            <div className="admin-brand-title">Portfolio Admin</div>
            <div className="admin-brand-sub">Digital Atelier Console</div>
          </div>
        </a>

        <nav className="admin-nav">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = currentPath === item.path;
            return (
              <button
                key={item.path}
                type="button"
                className={`admin-nav-btn ${isActive ? 'is-active' : ''}`}
                onClick={() => handleNav(item.path)}
              >
                <span className="admin-nav-left">
                  <Icon size={16} aria-hidden="true" />
                  <span>{item.label}</span>
                </span>
                {item.showUnread && unreadCount > 0 && (
                  <span className="admin-badge" aria-label={`${unreadCount} unread messages`}>
                    {unreadCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="admin-sidebar-foot">
          <button
            type="button"
            className="admin-nav-btn admin-logout-btn"
            onClick={onLogout}
          >
            <span className="admin-nav-left">
              <LogOut size={16} aria-hidden="true" />
              <span>Logout</span>
            </span>
          </button>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button
              type="button"
              className="admin-mobile-menu-btn"
              onClick={() => setSidebarOpen((prev) => !prev)}
              aria-label="Toggle admin sidebar"
            >
              {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
            <h1 className="admin-topbar-title">{activeItem.label}</h1>
          </div>

          <div className="admin-topbar-right">
            <span style={{ fontSize: '0.8rem', color: '#9A978F' }}>
              Signed in as <strong style={{ color: '#F2EFE9' }}>{admin?.username || 'Admin'}</strong>
            </span>
            <a
              href="/"
              className="admin-btn admin-btn-sm"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
            >
              View Site <ExternalLink size={13} aria-hidden="true" />
            </a>
          </div>
        </header>

        <main className="admin-content">{children}</main>
      </div>
    </div>
  );
};

export default AdminLayout;
