export const Github = ({ size = 24, className, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export const Linkedin = ({ size = 24, className, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export const AtelierMonogram = ({ size = 28, className, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 36 36"
    fill="none"
    className={className}
    aria-hidden="true"
    {...props}
  >
    <rect x="1" y="1" width="34" height="34" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.2" />
    <path
      d="M7 10.5h5.8c4.4 0 7 2.8 7 7.5s-2.6 7.5-7 7.5H7v-15zm3 2.6v9.8h2.6c2.5 0 4-1.8 4-4.9s-1.5-4.9-4-4.9H10z"
      fill="currentColor"
    />
    <path
      d="M27.8 14.1c-.9-.9-2.1-1.3-3.5-1.3-2.9 0-4.8 2.1-4.8 5.2s1.9 5.2 4.8 5.2c1.4 0 2.6-.4 3.5-1.3l1.7 1.9c-1.3 1.3-3.1 2-5.3 2-4.6 0-7.8-3.2-7.8-7.8s3.2-7.8 7.8-7.8c2.2 0 4 .7 5.3 2l-1.7 1.9z"
      fill="var(--accent)"
    />
  </svg>
);
