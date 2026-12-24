import { getApiBaseUrl } from '../config/api';

const TOKEN_KEY = 'dc_portfolio_admin_token';

export function getToken() {
  try {
    return window.localStorage.getItem(TOKEN_KEY) || '';
  } catch {
    return '';
  }
}

export function setToken(token) {
  try {
    if (token) {
      window.localStorage.setItem(TOKEN_KEY, token);
    } else {
      window.localStorage.removeItem(TOKEN_KEY);
    }
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function clearToken() {
  setToken('');
}

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

export async function adminRequest(path, options = {}) {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) {
    throw new ApiError('VITE_API_URL is not configured for this environment.', 0);
  }

  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${baseUrl}${path}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => null);

  if (response.status === 401) {
    clearToken();
    throw new ApiError(data?.message || 'Session expired. Please sign in again.', 401);
  }

  if (!response.ok) {
    throw new ApiError(data?.message || `Request failed (${response.status})`, response.status);
  }

  return data;
}

export const adminApi = {
  login: (username, password) =>
    adminRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),
  verify: () => adminRequest('/auth/verify'),
  getStats: () => adminRequest('/stats'),

  list: (resource) => adminRequest(`/${resource}`),
  create: (resource, body) =>
    adminRequest(`/${resource}`, { method: 'POST', body: JSON.stringify(body) }),
  update: (resource, id, body) =>
    adminRequest(`/${resource}/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  remove: (resource, id) =>
    adminRequest(`/${resource}/${id}`, { method: 'DELETE' }),

  getContacts: () => adminRequest('/contacts'),
  setContactRead: (id, read) =>
    adminRequest(`/contacts/${id}/read`, { method: 'PATCH', body: JSON.stringify({ read }) }),
  deleteContact: (id) =>
    adminRequest(`/contacts/${id}`, { method: 'DELETE' }),

  getProfile: () => adminRequest('/profile'),
  updateProfile: (body) =>
    adminRequest('/profile', { method: 'PUT', body: JSON.stringify(body) }),
  getSettings: () => adminRequest('/settings'),
  updateSettings: (body) =>
    adminRequest('/settings', { method: 'PUT', body: JSON.stringify(body) }),
};
