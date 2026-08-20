import React, { useState } from 'react';
import { Download, ArrowRight, MessageSquare, Code2, Briefcase, Star, Copy, Check } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';
import Typewriter from './Typewriter';
import profileImg from '../assets/profile.png';

const Hero = ({ onNavigate }) => {
  const [copied, setCopied] = useState(false);
  const titles = ['MERN Stack Developer', 'Full Stack Developer', 'React.js Specialist', 'CSE Engineering Student'];

  const stats = [
    { icon: <Code2 size={16} />, label: '200+ Problems', sub: 'LeetCode' },
    { icon: <Briefcase size={16} />, label: '3+ Projects', sub: 'Deployed' },
    { icon: <Star size={16} />, label: '8.5 CGPA', sub: 'Academic' },
  ];

  const techStack = ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript', 'Tailwind CSS'];

  const handleResumeDownload = () => {
    window.open('/resume.html', '_blank', 'noopener,noreferrer');
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('deepanshikalkhanday@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="hero" className="hero section">
      <div className="container hero-grid">
        <div className="hero-content reveal">
          <div className="hero-welcome-wrapper">
            <span className="hero-welcome">
              <span className="hero-wave">👋</span> Welcome to my portfolio
            </span>
            <button 
              className={`hero-copy-email-btn ${copied ? 'copied' : ''}`}
              onClick={handleCopyEmail}
              title="Click to copy email address"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? 'Email Copied!' : 'deepanshikalkhanday@gmail.com'}</span>
            </button>
          </div>

          <h1 className="hero-name">
            Hi, I'm <span className="gradient-text">Deepanshi</span>
          </h1>

          <div className="hero-title">
            <span style={{ marginRight: '8px' }}>I'm a </span>
            <span className="gradient-text">
              <Typewriter words={titles} typingSpeed={90} deletingSpeed={45} delayBetweenWords={2200} />
            </span>
          </div>

          <p className="hero-desc">
            A passionate MERN Stack Developer and Computer Science Engineering student dedicated to building responsive, scalable, and user-centric web applications. I love turning creative ideas into powerful digital solutions using MongoDB, Express.js, React.js, and Node.js, while continuously learning and improving my development skills.
          </p>

          {/* Quick Tech Stack Pills */}
          <div className="hero-tech-pills reveal reveal-delay-1">
            {techStack.map((tech, idx) => (
              <span key={idx} className="hero-tech-pill">
                <span className="hero-tech-dot"></span>
                {tech}
              </span>
            ))}
          </div>

          {/* Hero Stats Row */}
          <div className="hero-stats reveal reveal-delay-1">
            {stats.map((stat, i) => (
              <div key={i} className="hero-stat-badge">
                <span className="hero-stat-icon">{stat.icon}</span>
                <div>
                  <span className="hero-stat-label">{stat.label}</span>
                  <span className="hero-stat-sub">{stat.sub}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="hero-actions reveal reveal-delay-2">
            <button id="hero-view-projects" className="btn btn-primary" onClick={() => onNavigate('projects')}>
              View Projects <ArrowRight size={18} />
            </button>
            <button id="hero-contact" className="btn btn-secondary" onClick={() => onNavigate('contact')}>
              Contact Me <MessageSquare size={18} />
            </button>
            <button id="hero-download-cv" className="btn btn-secondary" onClick={handleResumeDownload}>
              Download CV <Download size={18} />
            </button>
          </div>

          {/* Social links under CTA */}
          <div className="hero-social reveal reveal-delay-3">
            <a href="https://github.com/Deepanshi6754" target="_blank" rel="noopener noreferrer" className="social-circle-btn" aria-label="GitHub profile" title="GitHub">
              <Github size={18} />
            </a>
            <a href="https://www.linkedin.com/in/deepanshichouhan" target="_blank" rel="noopener noreferrer" className="social-circle-btn" aria-label="LinkedIn profile" title="LinkedIn">
              <Linkedin size={18} />
            </a>
          </div>
        </div>

        <div className="hero-image-wrapper reveal reveal-delay-2">
          <div className="hero-blob"></div>
          <div className="hero-aura-ring"></div>
          <div className="hero-img-card">
            <img src={profileImg} alt="Deepanshi - MERN Stack Developer" />
            <div className="hero-img-glow"></div>
          </div>

          {/* Floating badge — top right */}
          <div className="hero-float-badge hero-float-badge--tr glass-panel">
            <span className="hero-float-icon">⚡</span>
            <span className="hero-float-text">Open to Work</span>
          </div>

          {/* Floating badge — bottom left */}
          <div className="hero-float-badge hero-float-badge--bl glass-panel">
            <span className="hero-float-icon">🚀</span>
            <span className="hero-float-text">MERN Stack</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

