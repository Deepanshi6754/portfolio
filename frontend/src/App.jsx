import { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import CustomCursor from './components/CustomCursor';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import { getApiBaseUrl } from './config/api';

const About = lazy(() => import('./components/About'));
const Skills = lazy(() => import('./components/Skills'));
const Projects = lazy(() => import('./components/Projects'));
const Experience = lazy(() => import('./components/Experience'));
const Certifications = lazy(() => import('./components/Certifications'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));

const FALLBACK_DATA = {
  skills: [],
  projects: [],
  experiences: [
    {
      role: 'MERN Stack Industrial Training',
      company: 'Excellence Technology Pvt. Ltd.',
      location: 'Mohali, Punjab',
      duration: 'June 2026 – July 2026',
      type: 'Industrial Training',
      description: [
        'Developed scalable MERN Stack web applications using React.js, Node.js, Express.js, and MongoDB.',
        'Built secure REST APIs using JWT Authentication and bcrypt encryption.',
        'Integrated MongoDB database with structured backend architecture and Git/GitHub collaboration.',
      ],
    },
    {
      role: 'Full Stack Development Training',
      company: 'Coding Blocks',
      location: 'Panipat, Haryana',
      duration: 'June 2025 – July 2025',
      type: 'Training',
      description: [
        'Built responsive web applications using React.js.',
        'Developed REST APIs using Node.js and Express.js.',
        'Integrated frontend and backend modules following MVC architecture.',
      ],
    },
    {
      role: 'Frontend & Data Analytics Internship',
      company: 'Geeta Technical Hub',
      location: 'Panipat, Haryana',
      duration: 'June 2024 – July 2024',
      type: 'Internship',
      description: [
        'Designed responsive user interfaces using React.js, HTML, CSS, and JavaScript.',
        'Created Power BI dashboards for business insights.',
        'Performed data cleaning and visualization using Excel and Power BI.',
      ],
    },
  ],
  certifications: [
    {
      title: 'Introduction to Internet of Things',
      issuer: 'NPTEL — IIT Kharagpur',
      tag: 'Elite · 76%',
      date: '2024',
      verifyUrl: '#',
    },
    {
      title: 'Introduction to Google Cloud Platform',
      issuer: 'Simplilearn',
      tag: 'Cloud',
      date: '2025',
      verifyUrl: '#',
    },
    {
      title: 'Spring Boot Development',
      issuer: 'ICAT',
      tag: 'Backend',
      date: '2025',
      verifyUrl: '#',
    },
    {
      title: 'Prompt Engineering',
      issuer: 'Online Certification',
      tag: 'AI Workflows',
      date: '2025',
      verifyUrl: '#',
    },
  ],
  achievements: [
    {
      title: 'Three Industry Internships & Trainings',
      value: '2024 – 2026',
      details:
        'Completed practical training across MERN Stack, Full Stack Web Development, and Frontend & Data Analytics.',
    },
    {
      title: 'HackForge 2025 Hackathon',
      value: 'Participant',
      details: 'Collaborated in a team environment to build software solutions under time constraints.',
    },
    {
      title: 'NPTEL Elite Certification',
      value: '76% · IIT Kharagpur',
      details: 'Earned Elite standing in Introduction to Internet of Things.',
    },
    {
      title: 'Full-Stack MERN Deployments',
      value: 'GitHub & Vercel',
      details: 'Built and deployed Zenith, RecipeHub — Recipe Sharing Platform, and KimiChat with REST APIs and JWT auth.',
    },
  ],
};

const SECTION_IDS = [
  'hero',
  'about',
  'skills',
  'projects',
  'experience',
  'credentials',
  'contact',
];

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isDarkTheme, setIsDarkTheme] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');

  const [skills, setSkills] = useState(FALLBACK_DATA.skills);
  const [projects, setProjects] = useState(FALLBACK_DATA.projects);
  const [experiences, setExperiences] = useState(FALLBACK_DATA.experiences);
  const [certifications, setCertifications] = useState(FALLBACK_DATA.certifications);
  const [achievements, setAchievements] = useState(FALLBACK_DATA.achievements);

  useEffect(() => {
    const loaderTimer = setTimeout(() => setIsLoading(false), 320);
    return () => clearTimeout(loaderTimer);
  }, []);

  useEffect(() => {
    const apiUrl = getApiBaseUrl();
    if (!apiUrl) return undefined;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3500);

    const fetchPortfolioData = async () => {
      try {
        const endpoints = [
          'skills',
          'projects',
          'experiences',
          'certifications',
          'achievements',
        ];

        const [skillsRes, projectsRes, expRes, certsRes, achRes] = await Promise.all(
          endpoints.map((ep) =>
            fetch(`${apiUrl}/${ep}`, { signal: controller.signal })
              .then((r) => (r.ok ? r.json() : null))
              .catch(() => null)
          )
        );

        if (Array.isArray(skillsRes) && skillsRes.length > 0) setSkills(skillsRes);
        if (Array.isArray(projectsRes) && projectsRes.length > 0) setProjects(projectsRes);
        if (Array.isArray(expRes) && expRes.length > 0) setExperiences(expRes);
        if (Array.isArray(certsRes) && certsRes.length > 0) setCertifications(certsRes);
        if (Array.isArray(achRes) && achRes.length > 0) setAchievements(achRes);
      } catch {
        // Fallback data already initialized
      } finally {
        clearTimeout(timeoutId);
      }
    };

    fetchPortfolioData();
    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  const toggleTheme = useCallback(() => {
    setIsDarkTheme((prev) => !prev);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('light-theme', !isDarkTheme);
  }, [isDarkTheme]);

  // Observe both initial and lazy-mounted .reveal-item nodes + track active section
  useEffect(() => {
    const revealVisibleInViewport = () => {
      const thresholdY = window.innerHeight + 120;
      document.querySelectorAll('.reveal-item:not(.is-visible)').forEach((el) => {
        if (el.getBoundingClientRect().top <= thresholdY) {
          el.classList.add('is-visible');
        }
      });
    };

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: '120px 0px 120px 0px' }
    );

    const observeAllReveals = () => {
      document.querySelectorAll('.reveal-item:not(.is-visible)').forEach((el) => {
        revealObserver.observe(el);
      });
      revealVisibleInViewport();
    };

    observeAllReveals();

    const mutationObserver = new MutationObserver(() => {
      observeAllReveals();
    });
    const mainEl = document.getElementById('main-content');
    if (mainEl) {
      mutationObserver.observe(mainEl, { childList: true, subtree: true });
    }

    const handleScroll = () => {
      revealVisibleInViewport();

      const scrollMarker = window.scrollY + 180;
      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTION_IDS[i]);
        if (el && el.offsetTop <= scrollMarker) {
          setActiveSection(SECTION_IDS[i]);
          break;
        }
      }
    };

    handleScroll();

    const safetyTimer = setTimeout(() => {
      document.querySelectorAll('.reveal-item:not(.is-visible)').forEach((el) => {
        el.classList.add('is-visible');
      });
    }, 900);

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', revealVisibleInViewport, { passive: true });

    return () => {
      clearTimeout(safetyTimer);
      mutationObserver.disconnect();
      revealObserver.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', revealVisibleInViewport);
    };
  }, [isLoading]);

  const navigateToSection = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 74;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>
      <CustomCursor />
      <Loader isLoading={isLoading} />
      <div className="editorial-backdrop" aria-hidden="true" />

      <Navbar
        isDarkTheme={isDarkTheme}
        toggleTheme={toggleTheme}
        activeSection={activeSection}
        onNavigate={navigateToSection}
      />

      <main id="main-content" tabIndex={-1}>
        <Hero onNavigate={navigateToSection} />
        <Suspense fallback={null}>
          <About />
          <Skills skills={skills} />
          <Projects projects={projects} />
          <Experience experiences={experiences} />
          <Certifications
            certifications={certifications}
            achievements={achievements}
          />
          <Contact />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer onNavigate={navigateToSection} />
      </Suspense>
    </>
  );
}

export default App;
