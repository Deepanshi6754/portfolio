import {
  Monitor,
  Server,
  Database,
  Smartphone,
  ShieldCheck,
  Cloud,
  Cpu,
  Link2,
  Layers,
} from 'lucide-react';

const getServiceIcon = (iconName = '') => {
  switch (String(iconName).toLowerCase()) {
    case 'frontend':
    case 'monitor':
    case 'ui':
      return <Monitor size={24} aria-hidden="true" />;
    case 'backend':
    case 'server':
      return <Server size={24} aria-hidden="true" />;
    case 'database':
    case 'db':
      return <Database size={24} aria-hidden="true" />;
    case 'responsive':
    case 'mobile':
      return <Smartphone size={24} aria-hidden="true" />;
    case 'security':
    case 'auth':
      return <ShieldCheck size={24} aria-hidden="true" />;
    case 'cloud':
    case 'deploy':
      return <Cloud size={24} aria-hidden="true" />;
    case 'fullstack':
    case 'cpu':
      return <Cpu size={24} aria-hidden="true" />;
    case 'api':
      return <Link2 size={24} aria-hidden="true" />;
    default:
      return <Layers size={24} aria-hidden="true" />;
  }
};

const Services = ({ services = [] }) => {
  if (!Array.isArray(services) || services.length === 0) return null;

  return (
    <section id="services" className="section-block">
      <div className="container">
        <div className="section-kicker-row reveal-item">
          <span className="section-kicker">
            <span className="section-kicker-num">03B //</span> Services
          </span>
          <span className="section-kicker">What I Build</span>
        </div>

        <div className="projects-band-intro reveal-item">
          <h2 className="section-heading-xl">
            Areas of <span className="serif-italic">expertise</span>
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {services.map((service, index) => (
            <article
              key={service._id || service.title || index}
              className="reveal-item"
              style={{
                border: '1px solid var(--bg-navy-border)',
                background: 'var(--bg-navy-card)',
                padding: '1.5rem',
                borderRadius: '4px',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem',
              }}
            >
              <div style={{ color: 'var(--accent)' }}>
                {getServiceIcon(service.icon)}
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.125rem',
                  fontWeight: 600,
                  color: 'var(--ink-on-navy)',
                  margin: 0,
                }}
              >
                {service.title}
              </h3>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.92rem',
                  lineHeight: 1.65,
                  color: 'var(--ink-on-navy-muted)',
                  margin: 0,
                }}
              >
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
