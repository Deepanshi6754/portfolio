import { useState, useMemo } from 'react';
import { ArrowUpRight, Code2 } from 'lucide-react';
import { Github } from './BrandIcons';

const CURATED_PROJECTS = [
  {
    key: 'zenith',
    number: '01',
    isReversed: false, // Image LEFT, Content RIGHT
    title: 'Zenith — Full Stack E-Commerce Platform',
    category: 'MERN E-Commerce',
    role: 'Full Stack Developer',
    image: '/projects/zenith.png',
    alt: 'Zenith full-stack e-commerce storefront and shopping cart preview',
    displayUrl: 'zenith-ashy-eight.vercel.app',
    hoverLabel: '01 · Storefront & Cart UI',
    description:
      'Built end-to-end to solve multi-step online storefront management—supporting product discovery, persistent cart state, order checkout, and authenticated customer accounts.',
    highlights: [
      'Designed and implemented the React + Redux storefront, product filtering, and cart flow',
      'Built Express.js REST APIs and MongoDB schemas for products, users, and order records',
      'Secured customer login and protected checkout routes with JWT authentication',
    ],
    architecture: [
      'React and Redux client managing catalog state, cart updates, and session persistence',
      'Express.js REST controllers validating payloads and verifying JWT bearer tokens',
      'MongoDB collections modeling user profiles, product inventory, and order history',
    ],
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Redux', 'JWT'],
    githubUrl: 'https://github.com/Deepanshi6754/zenith',
    liveUrl: 'https://zenith-ashy-eight.vercel.app/',
  },
  {
    key: 'recipe',
    number: '02',
    isReversed: true, // Content LEFT, Image RIGHT
    title: 'RecipeHub — Recipe Sharing Platform',
    category: 'Full Stack CRUD + Auth',
    role: 'Full Stack Developer',
    image: '/projects/recipe.png',
    alt: 'RecipeHub recipe discovery grid and filter interface',
    displayUrl: 'recipe-sharing-plateform.vercel.app',
    hoverLabel: '02 · Authenticated CRUD Platform',
    description:
      'Created a centralized web platform for home cooks to publish, organize, search, and update personal recipes with account-level ownership and persistent storage.',
    highlights: [
      'Implemented full CRUD recipe creation, editing, deletion, and keyword search',
      'Built user registration and login with bcrypt password hashing and JWT route guards',
      'Connected a responsive React UI to RESTful Node.js/Express.js endpoints and MongoDB',
    ],
    architecture: [
      'Responsive React UI with structured recipe filtering and form state validation',
      'RESTful Express.js API protecting create, edit, and delete endpoints by owner ID',
      'MongoDB user and recipe schemas with bcrypt password hashing',
    ],
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST APIs'],
    githubUrl: 'https://github.com/Deepanshi6754/Recipe-sharing-plateform',
    liveUrl: 'https://recipe-sharing-plateform.vercel.app/',
  },
  {
    key: 'kimichat',
    number: '03',
    isReversed: false, // Image LEFT, Content RIGHT
    title: 'KimiChat — Chat Application',
    category: 'Real-Time Messaging',
    role: 'Full Stack Developer',
    image: '/projects/kimichat.png',
    alt: 'KimiChat real-time messaging workspace preview',
    displayUrl: 'kimichat.vercel.app',
    hoverLabel: '03 · Real-Time Chat + AI Integration',
    description:
      'Engineered to deliver low-latency browser messaging—combining real-time Socket.IO room communication, authenticated user sessions, and AI-assisted chat support.',
    highlights: [
      'Built real-time bi-directional message delivery and room events using Socket.IO',
      'Implemented JWT-authenticated user access with MongoDB conversation persistence',
      'Developed the responsive React chat workspace integrating AI messaging workflows',
    ],
    architecture: [
      'Socket.IO event pipeline synchronizing live messages across connected clients',
      'JWT-verified Express routes and socket handshake authentication',
      'MongoDB persistence storing user accounts and message threads',
    ],
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'JWT'],
    githubUrl: 'https://github.com/Deepanshi6754/kimichat',
    liveUrl: 'https://kimichat.vercel.app/',
  },
];

const Projects = ({ projects = [] }) => {
  const [imgErrors, setImgErrors] = useState({});
  const [activeTabs, setActiveTabs] = useState({});

  const showcaseProjects = useMemo(() => {
    if (!Array.isArray(projects) || projects.length === 0) return CURATED_PROJECTS;

    return CURATED_PROJECTS.map((curated) => {
      const match = projects.find((p) => {
        const t = (p?.title || '').toLowerCase();
        return (
          t.includes(curated.key) ||
          (curated.key === 'recipe' && t.includes('recipe'))
        );
      });

      if (!match) return curated;
      return {
        ...curated,
        description: match.description || curated.description,
        technologies:
          Array.isArray(match.technologies) && match.technologies.length > 0
            ? match.technologies
            : curated.technologies,
        githubUrl:
          match.githubUrl && match.githubUrl !== '#'
            ? match.githubUrl
            : curated.githubUrl,
        liveUrl:
          match.liveUrl && match.liveUrl !== '#'
            ? match.liveUrl
            : curated.liveUrl,
      };
    });
  }, [projects]);

  const handleImgError = (key) => {
    setImgErrors((prev) => ({ ...prev, [key]: true }));
  };

  const setProjectTab = (key, tab) => {
    setActiveTabs((prev) => ({ ...prev, [key]: tab }));
  };

  const renderFallback = (title) => (
    <div
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.75rem',
        color: 'var(--ink-on-navy-muted)',
      }}
    >
      <Code2 size={42} style={{ color: 'var(--accent)' }} aria-hidden="true" />
      <span style={{ fontFamily: 'var(--font-heading)', fontSize: '0.875rem', fontWeight: 600 }}>
        {title}
      </span>
    </div>
  );

  return (
    <section id="projects" className="projects-band">
      <div className="container">
        <div className="section-kicker-row reveal-item">
          <span className="section-kicker">
            <span className="section-kicker-num">03 //</span> Selected Work
          </span>
          <span className="section-kicker">Full-Stack MERN Case Studies</span>
        </div>

        <div className="projects-band-intro reveal-item">
          <h2 className="section-heading-xl">
            Projects built from <span className="serif-italic">concept</span> to deployment
          </h2>
          <p className="projects-band-lead">
            Three full-stack web applications showcasing REST API architecture, MongoDB data
            modeling, JWT authentication, and responsive React interfaces.
          </p>
        </div>

        <div className="project-showcase-list">
          {showcaseProjects.map((project) => {
            const currentTab = activeTabs[project.key] || 'features';
            const bullets =
              currentTab === 'architecture' ? project.architecture : project.highlights;

            return (
              <article
                key={project.key}
                className={`project-spread ${
                  project.isReversed ? 'project-spread--reversed' : ''
                } reveal-item`}
              >
                {/* Media column is always first in DOM so mobile consistently stacks Image -> Content */}
                <div className="project-media-col">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-browser-frame"
                    data-cursor="LIVE"
                    aria-label={`Open ${project.title} live demo`}
                  >
                    <div className="browser-chrome">
                      <div className="browser-dots" aria-hidden="true">
                        <span />
                        <span />
                        <span />
                      </div>
                      <span className="browser-url">{project.displayUrl}</span>
                    </div>

                    <div className="project-img-viewport">
                      {!imgErrors[project.key] ? (
                        <img
                          src={project.image}
                          alt={project.alt}
                          width={1024}
                          height={1024}
                          loading="lazy"
                          decoding="async"
                          onError={() => handleImgError(project.key)}
                        />
                      ) : (
                        renderFallback(project.title)
                      )}
                      <div className="project-hover-bar">
                        <span>{project.hoverLabel}</span>
                        <span>Open Live App ↗</span>
                      </div>
                    </div>
                  </a>
                </div>

                <div className="project-copy-col">
                  <div className="project-num-row">
                    <span className="project-num-display">{project.number}</span>
                    <span className="project-category-tag">{project.category}</span>
                    <span className="project-role-meta">{project.role}</span>
                  </div>

                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>

                  <div
                    className="project-spec-tabs"
                    role="tablist"
                    aria-label={`${project.title} details`}
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={currentTab === 'features'}
                      className={`project-spec-tab ${
                        currentTab === 'features' ? 'is-active' : ''
                      }`}
                      onClick={() => setProjectTab(project.key, 'features')}
                    >
                      Features
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={currentTab === 'architecture'}
                      className={`project-spec-tab ${
                        currentTab === 'architecture' ? 'is-active' : ''
                      }`}
                      onClick={() => setProjectTab(project.key, 'architecture')}
                    >
                      Architecture
                    </button>
                  </div>

                  <ul className="project-highlights">
                    {bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="project-tech-strip">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="project-tech-chip">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-cta-links">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-editorial btn-editorial-primary"
                      data-cursor="OPEN"
                    >
                      Live Demo{' '}
                      <ArrowUpRight size={15} className="btn-arrow-icon" aria-hidden="true" />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-editorial btn-editorial-navy"
                      data-cursor="CODE"
                    >
                      <Github size={15} aria-hidden="true" /> GitHub Repository
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
