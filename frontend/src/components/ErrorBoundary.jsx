import { Component } from 'react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
            textAlign: 'center',
            backgroundColor: '#0E1218',
            color: '#F3EFE6',
            fontFamily: 'var(--font-body, sans-serif)',
          }}
        >
          <p
            style={{
              fontFamily: 'var(--font-heading, sans-serif)',
              fontSize: '0.78rem',
              fontWeight: 600,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: '#E26347',
              marginBottom: '0.75rem',
            }}
          >
            Unexpected Error
          </p>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>
            Something went wrong while rendering the page.
          </h1>
          <p style={{ color: '#C6C1B7', maxWidth: '44ch', marginBottom: '1.5rem' }}>
            Please reload the page. If the issue persists, contact{' '}
            <a href="mailto:deepanshikalkhandya@gmail.com" style={{ color: '#E26347' }}>
              deepanshikalkhandya@gmail.com
            </a>
            .
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="btn-editorial btn-editorial-primary"
          >
            Reload Portfolio
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
