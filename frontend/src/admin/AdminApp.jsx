import { useState, useEffect, useCallback } from 'react';
import './admin.css';
import { adminApi, getToken, clearToken } from './adminApi';
import AdminLogin from './AdminLogin';
import AdminLayout from './AdminLayout';
import AdminDashboard from './AdminDashboard';
import AdminResourcePage from './AdminResourcePage';
import AdminMessages from './AdminMessages';
import AdminSettings from './AdminSettings';

const RESOURCE_ROUTES = {
  '/admin/projects': 'projects',
  '/admin/skills': 'skills',
  '/admin/experience': 'experiences',
  '/admin/certifications': 'certifications',
  '/admin/achievements': 'achievements',
  '/admin/services': 'services',
};

const AdminApp = ({ pathname, onNavigate }) => {
  const [admin, setAdmin] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(() => Boolean(getToken()));
  const [unreadCount, setUnreadCount] = useState(0);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((curr) => (curr?.message === message ? null : curr));
    }, 3400);
  }, []);

  useEffect(() => {
    const token = getToken();
    if (!token) {
      if (pathname !== '/admin/login') {
        onNavigate('/admin/login', true);
      }
      return;
    }

    let active = true;
    adminApi
      .verify()
      .then((res) => {
        if (!active) return;
        setAdmin(res.admin);
        if (pathname === '/admin' || pathname === '/admin/' || pathname === '/admin/login') {
          onNavigate('/admin/dashboard', true);
        }
        adminApi
          .getStats()
          .then((s) => {
            if (active && typeof s?.counts?.unreadMessages === 'number') {
              setUnreadCount(s.counts.unreadMessages);
            }
          })
          .catch(() => {});
      })
      .catch(() => {
        if (!active) return;
        clearToken();
        setAdmin(null);
        if (pathname !== '/admin/login') {
          onNavigate('/admin/login', true);
        }
      })
      .finally(() => {
        if (active) setCheckingAuth(false);
      });

    return () => {
      active = false;
    };
  }, [onNavigate, pathname]);

  const handleAuthenticated = useCallback(
    (adminUser) => {
      setAdmin(adminUser);
      onNavigate('/admin/dashboard', true);
      showToast('Signed in successfully.', 'success');
    },
    [onNavigate, showToast]
  );

  const handleLogout = useCallback(() => {
    clearToken();
    setAdmin(null);
    setUnreadCount(0);
    onNavigate('/admin/login', true);
    showToast('Signed out.', 'success');
  }, [onNavigate, showToast]);

  if (checkingAuth) {
    return (
      <div className="admin-login-page">
        <div style={{ textAlign: 'center' }}>
          <div className="admin-skeleton" style={{ width: '180px', height: '14px', margin: '0 auto 0.75rem' }} />
          <div style={{ fontSize: '0.88rem', color: '#9A978F' }}>Verifying session...</div>
        </div>
      </div>
    );
  }

  if (!admin || pathname === '/admin/login') {
    return (
      <>
        <AdminLogin onAuthenticated={handleAuthenticated} onNavigate={onNavigate} />
        {toast && (
          <div className={`admin-toast is-${toast.type}`} role="status">
            {toast.message}
          </div>
        )}
      </>
    );
  }

  const normalizedPath =
    pathname === '/admin' || pathname === '/admin/' ? '/admin/dashboard' : pathname;

  let content;
  if (normalizedPath === '/admin/dashboard') {
    content = (
      <AdminDashboard
        onNavigate={onNavigate}
        onUnreadChange={setUnreadCount}
        onToast={showToast}
      />
    );
  } else if (normalizedPath === '/admin/messages') {
    content = (
      <AdminMessages onUnreadChange={setUnreadCount} onToast={showToast} />
    );
  } else if (normalizedPath === '/admin/settings') {
    content = <AdminSettings onToast={showToast} />;
  } else if (RESOURCE_ROUTES[normalizedPath]) {
    content = (
      <AdminResourcePage
        key={RESOURCE_ROUTES[normalizedPath]}
        resourceKey={RESOURCE_ROUTES[normalizedPath]}
        onToast={showToast}
      />
    );
  } else {
    content = (
      <AdminDashboard
        onNavigate={onNavigate}
        onUnreadChange={setUnreadCount}
        onToast={showToast}
      />
    );
  }

  return (
    <>
      <AdminLayout
        currentPath={normalizedPath}
        admin={admin}
        unreadCount={unreadCount}
        onNavigate={onNavigate}
        onLogout={handleLogout}
      >
        {content}
      </AdminLayout>
      {toast && (
        <div className={`admin-toast is-${toast.type}`} role="status">
          {toast.message}
        </div>
      )}
    </>
  );
};

export default AdminApp;
