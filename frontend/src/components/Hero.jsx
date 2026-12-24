import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Download, MapPin } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';
import profileImg from '../assets/profile.png';

const ROLES = [
  'MERN Stack Developer',
  'Full Stack Developer',
  'React & Node.js Engineer',
  'Final-Year CSE Student',
];

const Hero = ({ onNavigate, profile }) => {
  const [roleIndex, setRoleIndex] = useState(0);

  const githubUrl = profile?.githubUrl || 'https://github.com/Deepanshi6754';
  const linkedinUrl = profile?.linkedinUrl || 'https://www.linkedin.com/in/deepanshichouhan';
  const resumeUrl = profile?.resumeUrl || '/Deepanshi_Chouhan_Resume.pdf';
  const portraitSrc = profile?.profileImage || profileImg;
  const fullName = (profile?.name || 'Deepanshi Chouhan').trim();
  const nameParts = fullName.split(/\s+/);
  const firstName = nameParts[0] || 'Deepanshi';
  const lastName = nameParts.slice(1).join(' ') || 'Chouhan';
  const locationText = profile?.location
    ? `${profile.location} · B.Tech CSE (2023–2027)`
    : 'Shamli, IN · B.Tech CSE (2023–2027)';
  const introText =
    profile?.about ||
    'Final-year B.Tech Computer Science and Engineering student at Geeta University (2023–2027). I build full-stack web applications with React, Node.js, Express.js, and MongoDB—from REST APIs and JWT authentication to responsive user interfaces.';

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="hero" className="hero-section">
      <div className="hero-watermark" aria-hidden="true">DC</div>
      <div className="container">
        {/* Top Editorial Metadata Strip */}
        <div className="hero-meta-strip">
          <span>REF // MERN &amp; FULL STACK DEVELOPER</span>
          <span className="hero-status-pill">
            <span className="status-pulse" aria-hidden="true" />
            <MapPin size={13} aria-hidden="true" /> {locationText}
          </span>
        </div>

        {/* Balanced 2-Column Swiss Poster Hero */}
        <div className="hero-editorial-grid">
          <div className="hero-copy-col">
            <div className="hero-role-strip">
              <span className="hero-role-rotator" aria-live="polite">
                <span key={roleIndex} className="role-word">
                  {ROLES[roleIndex]}
                </span>
              </span>
            </div>

            <h1 className="hero-oversized-name">
              {firstName}
              <span className="surname-row">
                <span className="hero-name-rule" aria-hidden="true" />
                <span>{lastName}</span>
              </span>
            </h1>

            <p className="hero-statement">
              {profile?.headline ? (
                profile.headline
              ) : (
                <>
                  Turning ideas into <em>meaningful</em> digital experiences.
                </>
              )}
            </p>

            <p className="hero-intro-copy">{introText}</p>

            <div className="hero-cta-row">
              <button
                type="button"
                id="hero-view-work"
                className="btn-editorial btn-editorial-primary"
                onClick={() => onNavigate('projects')}
                data-cursor="WORK"
              >
                View My Work <ArrowDownRight size={16} className="btn-arrow-icon" aria-hidden="true" />
              </button>

              <button
                type="button"
                id="hero-contact-cta"
                className="btn-editorial btn-editorial-outline"
                onClick={() => onNavigate('contact')}
              >
                Contact Me <ArrowUpRight size={16} className="btn-arrow-icon" aria-hidden="true" />
              </button>

              <a
                id="hero-download-resume"
                href={resumeUrl}
                download="Deepanshi_Chouhan_Resume.pdf"
                className="btn-editorial btn-editorial-outline"
                data-cursor="PDF"
              >
                Download Resume <Download size={15} aria-hidden="true" />
              </a>
            </div>

            <div className="hero-links-row">
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-anchor"
              >
                <Github size={15} /> {githubUrl.replace(/^https?:\/\//i, '').replace(/\/$/, '')} <ArrowUpRight size={13} />
              </a>

              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-anchor"
              >
                <Linkedin size={15} /> {linkedinUrl.replace(/^https?:\/\//i, '').replace(/\/$/, '')} <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

          <div className="hero-visual-col">
            <div className="portrait-frame">
              <span className="portrait-frame-corner tl" aria-hidden="true" />
              <span className="portrait-frame-corner tr" aria-hidden="true" />
              <span className="portrait-frame-corner bl" aria-hidden="true" />
              <span className="portrait-frame-corner br" aria-hidden="true" />

              <div className="portrait-img-box">
                <img
                  src={portraitSrc}
                  alt={`${fullName} — MERN Stack Developer`}
                  width={480}
                  height={520}
                  loading="eager"
                  decoding="async"
                />
                <span className="portrait-fig-tag">Fig. 01 // Portrait</span>
              </div>

              <div className="portrait-caption">
                <span>{fullName}</span>
                <span>Geeta University · CSE</span>
              </div>
            </div>
          </div>
        </div>

        {/* Baseline Scroll Interaction */}
        <div className="hero-scroll-cue">
          <button
            type="button"
            className="scroll-cue-btn"
            onClick={() => onNavigate('about')}
          >
            <span className="scroll-cue-line" aria-hidden="true" />
            <span>Scroll to explore story</span>
          </button>

          <span className="hero-stack-echo">
            React · Node · Express · MongoDB
          </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
