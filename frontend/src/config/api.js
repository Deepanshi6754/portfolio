export function getApiBaseUrl() {
  const configured = import.meta.env.VITE_API_URL;
  if (typeof configured === 'string' && configured.trim().length > 0) {
    return configured.trim().replace(/\/+$/, '');
  }

  if (import.meta.env.DEV) {
    return 'http://localhost:5000/api';
  }

  return null;
}
