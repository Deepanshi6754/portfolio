import { useState } from 'react';
import { Lock, ArrowLeft } from 'lucide-react';
import { AtelierMonogram } from '../components/BrandIcons';
import { adminApi, setToken } from './adminApi';

const AdminLogin = ({ onAuthenticated, onNavigate }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password) {
      setError('Please enter your admin username/email and password.');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const data = await adminApi.login(username.trim(), password);
      if (data?.token && data?.admin) {
        setToken(data.token);
        onAuthenticated(data.admin);
      } else {
        setError('Unexpected response from authentication server.');
      }
    } catch (err) {
      setError(err.message || 'Invalid credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <AtelierMonogram size={32} />
          <div>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.05rem' }}>
              Portfolio Admin
            </div>
            <div style={{ fontSize: '0.78rem', color: '#9A978F' }}>
              Protected content console
            </div>
          </div>
        </div>

        <h1
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.45rem',
            fontWeight: 700,
            marginBottom: '0.35rem',
          }}
        >
          Sign in
        </h1>
        <p style={{ fontSize: '0.88rem', color: '#9A978F', marginBottom: '1.5rem' }}>
          Authenticate with your configured administrator account.
        </p>

        {error && (
          <div className="admin-alert" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="admin-field">
            <label htmlFor="admin-username">Username or Email</label>
            <input
              id="admin-username"
              type="text"
              className="admin-input"
              autoComplete="username"
              placeholder="Enter admin username or email"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="admin-field">
            <label htmlFor="admin-password">Password</label>
            <input
              id="admin-password"
              type="password"
              className="admin-input"
              autoComplete="current-password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="admin-btn admin-btn-primary"
            style={{ marginTop: '0.35rem', padding: '0.72rem 1rem' }}
            disabled={submitting}
          >
            <Lock size={15} aria-hidden="true" />
            {submitting ? 'Signing in...' : 'Sign In to Dashboard'}
          </button>
        </form>

        <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid rgba(242,239,233,0.1)' }}>
          <button
            type="button"
            className="admin-btn admin-btn-sm"
            onClick={() => onNavigate('/')}
          >
            <ArrowLeft size={14} aria-hidden="true" /> Back to Public Portfolio
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
