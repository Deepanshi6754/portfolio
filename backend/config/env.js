const crypto = require('crypto');

const isProduction = process.env.NODE_ENV === 'production';
let ephemeralDevSecret = null;

function getJwtSecret() {
  const configured = process.env.JWT_SECRET;
  if (configured && configured.length >= 16) {
    return configured;
  }

  if (isProduction) {
    throw new Error('FATAL: JWT_SECRET environment variable must be set (min 16 characters) in production.');
  }

  if (!ephemeralDevSecret) {
    ephemeralDevSecret = crypto.randomBytes(32).toString('hex');
    console.warn('WARNING: JWT_SECRET missing or too short — using ephemeral development secret.');
  }
  return ephemeralDevSecret;
}

function getAllowedOrigins() {
  const origins = new Set([
    'https://deepanshi-portfolio.vercel.app',
    'https://portfolio-mu-two-ejdsq0fldg.vercel.app',
  ]);

  const envSources = [
    process.env.FRONTEND_URL,
    process.env.ALLOWED_ORIGINS,
    process.env.CORS_ORIGINS,
  ].filter(Boolean);
  for (const raw of envSources) {
    raw
      .split(',')
      .map((s) => s.trim().replace(/^['"]|['"]$/g, '').replace(/\/+$/, ''))
      .filter(Boolean)
      .forEach((origin) => origins.add(origin));
  }

  if (!isProduction) {
    origins.add('http://localhost:5173');
    origins.add('http://127.0.0.1:5173');
    origins.add('http://localhost:4173');
    origins.add('http://127.0.0.1:4173');
  }

  return Array.from(origins);
}

module.exports = {
  isProduction,
  getJwtSecret,
  getAllowedOrigins,
};
