import { useState, useEffect, useRef } from 'react';
import { Sun, Moon, Menu, X, ArrowUpRight } from 'lucide-react';
import { AtelierMonogram } from './BrandIcons';

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];

const Navbar = ({ isDarkTheme, toggleTheme, activeSection, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const toggleBtnRef = useRef(null);
  const drawerCloseBtnRef = useRef(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 36);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? (scrollY / docHeight) * 100 : 0);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? 'hidden' : '';

    if (isMobileOpen) {
      wasOpenRef.current = true;
      drawerCloseBtnRef.current?.focus();
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      toggleBtnRef.current?.focus();
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileOpen]);

  const handleLinkClick = (id) => {
    setIsMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <div
        className="scroll-progress-line"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <header className={`site-header ${isScrolled ? 'is-scrolled' : ''}`}>
        <div className="container nav-inner">
          <a
            href="#hero"
            className="wordmark"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('hero');
            }}
            aria-label="Deepanshi Chouhan home"
          >
            <AtelierMonogram size={28} />
            <span className="wordmark-tag">/ Deepanshi Chouhan</span>
          </a>

          <nav className="nav-links-desktop" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`nav-item-link ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="nav-actions">
            <a
              href="/Deepanshi_Chouhan_Resume.pdf"
              download="Deepanshi_Chouhan_Resume.pdf"
              className="nav-resume-pill"
              data-cursor="PDF"
            >
              Resume <ArrowUpRight size={14} aria-hidden="true" />
            </a>

            <button
              type="button"
              className="theme-switch-btn"
              onClick={toggleTheme}
              aria-label={isDarkTheme ? 'Switch to light editorial theme' : 'Switch to dark editorial theme'}
              title={isDarkTheme ? 'Switch to light editorial theme' : 'Switch to dark editorial theme'}
            >
              {isDarkTheme ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
            </button>

            <button
              ref={toggleBtnRef}
              type="button"
              className="mobile-toggle-btn"
              onClick={() => setIsMobileOpen((prev) => !prev)}
              aria-label="Open navigation menu"
              aria-expanded={isMobileOpen}
              aria-controls="mobile-nav-drawer"
            >
              {isMobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer ${isMobileOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!isMobileOpen}
      >
        <div className="mobile-drawer-head">
          <span className="wordmark">
            <AtelierMonogram size={28} />
          </span>
          <button
            ref={drawerCloseBtnRef}
            type="button"
            className="theme-switch-btn"
            style={{ borderColor: 'rgba(245,242,235,0.22)' }}
            onClick={() => setIsMobileOpen(false)}
            aria-label="Close navigation menu"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <nav className="mobile-drawer-links" aria-label="Mobile sections">
          {NAV_LINKS.map((link, index) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`mobile-drawer-link ${activeSection === link.id ? 'is-active' : ''}`}
              style={{ transitionDelay: isMobileOpen ? `${0.06 * index}s` : '0s' }}
              tabIndex={isMobileOpen ? 0 : -1}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.id);
              }}
            >
              <span>{link.label}</span>
              <span className="idx">0{index + 1}</span>
            </a>
          ))}
        </nav>

        <div className="mobile-drawer-foot">
          <a
            href="/Deepanshi_Chouhan_Resume.pdf"
            download="Deepanshi_Chouhan_Resume.pdf"
            style={{ color: 'var(--accent)' }}
            tabIndex={isMobileOpen ? 0 : -1}
          >
            Download Resume (PDF) ↗
          </a>
          <span>deepanshikalkhandya@gmail.com</span>
        </div>
      </div>
    </>
  );
};

export default Navbar;
