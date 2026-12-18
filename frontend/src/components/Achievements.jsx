import { Award } from 'lucide-react';

const DEFAULT_ACHIEVEMENTS = [
  {
    title: 'Three Industry Internships & Trainings',
    value: '2024 – 2026',
    details:
      'Completed practical training across MERN Stack, Full Stack Web Development, and Frontend & Data Analytics.',
  },
  {
    title: 'HackForge 2025 Hackathon',
    value: 'Participant',
    details:
      'Collaborated in a team environment to build software prototypes under time constraints.',
  },
  {
    title: 'NPTEL Elite Certification',
    value: '76% · IIT Kharagpur',
    details: 'Earned Elite standing in Introduction to Internet of Things.',
  },
  {
    title: 'Full-Stack MERN Deployments',
    value: 'GitHub & Vercel',
    details:
      'Built and deployed Zenith, RecipeHub — Recipe Sharing Platform, and KimiChat with REST APIs and JWT auth.',
  },
];

const Achievements = ({ achievements = [] }) => {
  const items = Array.isArray(achievements) && achievements.length > 0
    ? achievements
    : DEFAULT_ACHIEVEMENTS;

  return (
    <aside className="achievements-panel reveal-item" aria-label="Verified achievements">
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingBottom: '0.85rem',
          borderBottom: '1px solid var(--bg-navy-border)',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '0.75rem',
            fontWeight: 600,
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            color: 'var(--ink-on-navy-muted)',
          }}
        >
          Verified Highlights
        </span>
        <Award size={16} style={{ color: 'var(--accent)' }} aria-hidden="true" />
      </div>

      <div className="achievements-list">
        {items.map((item, idx) => (
          <div key={item._id || `${item.title}-${idx}`} className="achievement-item">
            <div className="achievement-top">
              <h3 className="achievement-title">{item.title}</h3>
              <span className="achievement-tag">{item.value}</span>
            </div>
            <p className="achievement-desc">{item.details}</p>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default Achievements;
