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
    width: 1280,
    height: 800,
    alt: 'Zenith full-stack e-commerce homepage with search, promo rewards, and AI support',
    displayUrl: 'zenith-ashy-eight.vercel.app',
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
    image: '/projects/recipehub.png',
    width: 1280,
    height: 800,
    alt: 'RecipeHub (GourmetCraft) homepage with recipe search and recipe of the day',
    displayUrl: 'recipe-sharing-plateform.vercel.app',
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
    width: 1280,
    height: 800,
    alt: 'KimiChat AI-powered chat platform landing screen',
    displayUrl: 'kimichat.vercel.app',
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
  {
    key: 'fooddelight',
    number: '04',
    isReversed: true, // Content LEFT, Image RIGHT
    title: 'FoodDelight — Full-Stack Food Delivery Platform',
    category: 'Food Delivery',
    role: 'Full Stack Developer',
    image: '/projects/food-delight.png',
    width: 1280,
    height: 800,
    alt: 'FoodDelight full-stack food delivery homepage with search and cuisine browsing',
    displayUrl: 'food-delivery-system-seven-omega.vercel.app',
    description:
      'A full-stack food delivery platform that allows users to browse food, place orders, make payments and track orders in real time.',
    highlights: [
      'User authentication',
      'Food browsing and ordering',
      'Cart and order management',
      'Razorpay payments',
      'Cash on Delivery',
      'Real-time order tracking',
    ],
    architecture: [
      'React, Vite, React Router, and Redux Toolkit frontend managing browsing, cart, and order views',
      'Node.js and Express.js REST APIs with JWT authentication and Mongoose data models',
      'Socket.IO real-time order tracking paired with Razorpay and Cash on Delivery flows',
    ],
    technologies: [
      'React',
      'Vite',
      'Redux Toolkit',
      'React Router',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'Socket.IO',
      'JWT',
      'Razorpay',
    ],
    githubUrl: 'https://github.com/Deepanshi6754/Food_Delivery_System',
    liveUrl: 'https://food-delivery-system-seven-omega.vercel.app/',
  },
  {
    key: 'liveaudition',
    number: '05',
    isReversed: false, // Image LEFT, Content RIGHT
    title: 'Live Audition — Real-Time Auction Marketplace',
    category: 'Auction Marketplace',
    role: 'Full Stack Developer',
    image: '/projects/live-audition.png',
    width: 1280,
    height: 800,
    alt: 'Live Audition real-time auction marketplace homepage and live trading console',
    displayUrl: 'github.com/Deepanshi6754/liveaudition',
    description:
      'A full-stack auction marketplace where sellers can list products and bidders can participate in real-time auctions.',
    highlights: [
      'Bidder and seller authentication',
      'Seller verification',
      'Auction and item management',
      'Real-time bidding',
      'Auction scheduling',
      'Winner selection',
      'Payments and order management',
      'Notifications and admin dashboard',
    ],
    architecture: [
      'React and Redux Toolkit interface for auction listings, bidding, and admin dashboard',
      'Node.js, Express.js, and MongoDB backend supporting seller verification and order flows',
      'Socket.IO real-time bidding paired with BullMQ automated auction scheduling',
    ],
    technologies: [
      'React',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Socket.IO',
      'BullMQ',
      'Redux Toolkit',
    ],
    githubUrl: 'https://github.com/Deepanshi6754/liveaudition',
    liveUrl: null,
  },
];

const normalizeHost = (url) => {
  if (!url || typeof url !== 'string' || url === '#') return '';
  try {
    const parsed = new URL(url);
    return `${parsed.hostname}${parsed.pathname === '/' ? '' : parsed.pathname}`;
  } catch {
    return url.replace(/^https?:\/\//i, '').replace(/\/$/, '');
  }
};

const findCuratedFallback = (project) => {
  const t = (project?.title || '').toLowerCase();
  return CURATED_PROJECTS.find(
    (curated) =>
      t.includes(curated.key) ||
      (curated.key === 'recipe' && t.includes('recipe')) ||
      (curated.key === 'fooddelight' && t.includes('food')) ||
      (curated.key === 'liveaudition' && t.includes('audition'))
  );
};

const Projects = ({ projects = [], useApiData = false }) => {
  const [imgErrors, setImgErrors] = useState({});
  const [activeTabs, setActiveTabs] = useState({});

  const showcaseProjects = useMemo(() => {
    if (!useApiData || !Array.isArray(projects) || projects.length === 0) {
      return CURATED_PROJECTS;
    }

    return projects.map((item, idx) => {
      const curated = findCuratedFallback(item);
      const validGithub =
        item.githubUrl && item.githubUrl !== '#' ? item.githubUrl : curated?.githubUrl || '';
      const validLive =
        item.liveUrl && item.liveUrl !== '#' ? item.liveUrl : null;
      const imageSrc = item.image || curated?.image || '';
      const key = item._id || curated?.key || `project-${idx + 1}`;

      const highlights =
        Array.isArray(item.highlights) && item.highlights.length > 0
          ? item.highlights
          : curated?.highlights || [];
      const architecture =
        Array.isArray(item.architecture) && item.architecture.length > 0
          ? item.architecture
          : curated?.architecture || highlights;

      return {
        key,
        number: String(idx + 1).padStart(2, '0'),
        isReversed: idx % 2 === 1,
        title: item.title || curated?.title || `Project ${idx + 1}`,
        category: item.category || curated?.category || 'Full Stack Project',
        role: item.role || curated?.role || 'Full Stack Developer',
        image: imageSrc,
        width: 1280,
        height: 800,
        alt: item.title
          ? `${item.title} application screenshot`
          : curated?.alt || 'Project screenshot',
        displayUrl:
          normalizeHost(validLive) ||
          normalizeHost(validGithub) ||
          curated?.displayUrl ||
          'github.com',
        description: item.description || curated?.description || '',
        highlights,
        architecture,
        technologies:
          Array.isArray(item.technologies) && item.technologies.length > 0
            ? item.technologies
            : curated?.technologies || [],
        githubUrl: validGithub,
        liveUrl: validLive,
      };
    });
  }, [projects, useApiData]);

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
        padding: '1.5rem',
        textAlign: 'center',
      }}
    >
      <Code2 size={38} style={{ color: 'var(--accent)' }} aria-hidden="true" />
      <span style={{ fontFamily: 'var(--font-heading)', fontSize: '0.9rem', fontWeight: 600 }}>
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
            Five full-stack web applications showcasing REST API architecture, MongoDB data
            modeling, JWT authentication, real-time Socket.IO workflows, and responsive React interfaces.
          </p>
        </div>

        <div className="project-showcase-list">
          {showcaseProjects.map((project) => {
            const currentTab = activeTabs[project.key] || 'features';
            const bullets =
              currentTab === 'architecture' ? project.architecture : project.highlights;
            const hasLiveDemo = Boolean(project.liveUrl);

            return (
              <article
                key={project.key}
                className={`project-spread ${
                  project.isReversed ? 'project-spread--reversed' : ''
                } reveal-item`}
              >
                {/* Media column is always first in DOM so mobile consistently stacks Image -> Content */}
                <div className="project-media-col">
                  <div className="project-browser-frame">
                    <div className="browser-chrome">
                      <div className="browser-dots" aria-hidden="true">
                        <span />
                        <span />
                        <span />
                      </div>
                      <span className="browser-url">{project.displayUrl}</span>
                    </div>

                    <div className="project-img-viewport">
                      {project.image && !imgErrors[project.key] ? (
                        <img
                          src={project.image}
                          alt={project.alt}
                          width={project.width}
                          height={project.height}
                          loading="lazy"
                          decoding="async"
                          onError={() => handleImgError(project.key)}
                        />
                      ) : (
                        renderFallback(project.title)
                      )}
                    </div>
                  </div>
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
                    {hasLiveDemo && (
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
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`btn-editorial ${
                        hasLiveDemo ? 'btn-editorial-navy' : 'btn-editorial-primary'
                      }`}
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
