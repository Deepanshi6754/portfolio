import { ArrowUp, Download, ExternalLink } from 'lucide-react';
import { AtelierMonogram } from './BrandIcons';

const FOOTER_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];

const Footer = ({ onNavigate, profile }) => {
  const resumeUrl = profile?.resumeUrl || '/Deepanshi_Chouhan_Resume.pdf';
  const brandName = (profile?.name || 'Deepanshi Chouhan').toUpperCase();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-row">
          <div>
            <div className="footer-brand" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.65rem' }}>
              <AtelierMonogram size={24} />
              <span>{brandName}<span style={{ color: 'var(--accent)' }}>.</span></span>
            </div>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.8125rem',
                color: 'var(--ink-on-navy-muted)',
                marginTop: '0.25rem',
              }}
            >
              MERN Stack Developer · Geeta University CSE &apos;27
            </p>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            {FOOTER_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => onNavigate(link.id)}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
            <a
              href={resumeUrl}
              download="Deepanshi_Chouhan_Resume.pdf"
              className="btn-editorial btn-editorial-primary"
              style={{ padding: '0.65rem 1.1rem' }}
            >
              <Download size={14} /> Resume PDF
            </a>
            <a
              href="/resume.html"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-editorial btn-editorial-navy"
              style={{ padding: '0.65rem 1rem' }}
            >
              View CV <ExternalLink size={13} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {profile?.name || 'Deepanshi Chouhan'} · Built with React, Node.js, Express &amp; MongoDB
          </span>

          <button
            type="button"
            className="top-btn"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
          >
            Back to top <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
