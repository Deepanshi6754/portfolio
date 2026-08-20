import React, { useState, useEffect } from 'react';
import Loader from './components/Loader';
import ParticlesBackground from './components/ParticlesBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';

// ============================================================
//  LOCAL FALLBACK DATA (used when backend is not connected)
// ============================================================
const FALLBACK_DATA = {
  skills: [
    { name: 'HTML5', category: 'Frontend', percentage: 95, icon: 'html5' },
    { name: 'CSS3', category: 'Frontend', percentage: 90, icon: 'css3' },
    { name: 'JavaScript', category: 'Frontend', percentage: 88, icon: 'javascript' },
    { name: 'React.js', category: 'Frontend', percentage: 85, icon: 'react' },
    { name: 'Tailwind CSS', category: 'Frontend', percentage: 85, icon: 'tailwind' },
    { name: 'Bootstrap', category: 'Frontend', percentage: 80, icon: 'bootstrap' },
    { name: 'Node.js', category: 'Backend', percentage: 82, icon: 'node' },
    { name: 'Express.js', category: 'Backend', percentage: 80, icon: 'express' },
    { name: 'MongoDB', category: 'Database', percentage: 80, icon: 'mongodb' },
    { name: 'MySQL', category: 'Database', percentage: 75, icon: 'mysql' },
    { name: 'Git', category: 'Tools', percentage: 85, icon: 'git' },
    { name: 'GitHub', category: 'Tools', percentage: 88, icon: 'github' },
    { name: 'VS Code', category: 'Tools', percentage: 90, icon: 'vscode' },
    { name: 'Postman', category: 'Tools', percentage: 80, icon: 'postman' },
  ],

  projects: [
    {
      title: "KimiChat - AI Powered Chat Platform",
      description:
        "A real-time MERN Stack chat application with secure authentication, community chats, responsive UI, and AI-powered messaging features.",
      technologies: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Socket.io",
        "JWT",
      ],
      image: "/images/kimichat.png",
      githubUrl: "https://github.com/Deepanshi6754/kimichat",
      liveUrl: "https://kimichat.vercel.app",
    },

    {
      title: "AI Video Generator",
      description:
        "An AI-powered web application that generates videos from user prompts using modern AI APIs with secure backend integration.",
      technologies: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "AI API",
      ],
      image: "/images/aivideo.png",
      githubUrl: "https://github.com/Deepanshi6754/ai-video-generator",
      liveUrl: "https://ai-video-generator.vercel.app",
    },

    {
      title: "Recipe Sharing Platform",
      description:
        "A MERN Stack application where users can create, edit, delete, search and manage recipes with JWT authentication.",
      technologies: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "JWT",
        "bcrypt",
      ],
      image: "/images/recipe.png",
      githubUrl: "https://github.com/Deepanshi6754/recipe-sharing-platform",
      liveUrl: "https://recipe-sharing.vercel.app",
    },
  ],

  certifications: [
    {
      title: "Introduction to Internet of Things",
      issuer: "NPTEL (IIT Kharagpur)",
      date: "2024",
      image: "/images/nptel.jpg",
      verifyUrl: "YOUR_CERTIFICATE_LINK",
    },
    {
      title: "Google Cloud Platform Fundamentals",
      issuer: "Google Cloud",
      date: "2025",
      image: "/images/gcp.jpg",
      verifyUrl: "#",
    },
    {
      title: "Spring Boot Development",
      issuer: "ICAT",
      date: "2025",
      image: "/images/springboot.jpg",
      verifyUrl: "#",
    },
  ],

  experiences: [
    {
      role: "MERN Stack Developer Intern",
      company: "Excellence Technology Pvt. Ltd.",
      location: "Mohali, Punjab",
      duration: "June 2026 - July 2026",
      type: "Internship",
      description: [
        "Developed scalable MERN Stack web applications using React.js, Node.js, Express.js and MongoDB.",
        "Built secure REST APIs using JWT Authentication and bcrypt encryption.",
        "Integrated MongoDB database with optimized backend architecture.",
        "Worked collaboratively using Git, GitHub and Agile development practices."
      ]
    },

    {
      role: "Full Stack Developer Intern",
      company: "Coding Blocks",
      location: "Panipat, Haryana",
      duration: "June 2025 - July 2025",
      type: "Internship",
      description: [
        "Built responsive web applications using React.js.",
        "Developed REST APIs using Node.js and Express.js.",
        "Integrated frontend and backend modules.",
        "Improved application performance and code quality."
      ]
    },

    {
      role: "Frontend & Data Analytics Intern",
      company: "Geeta Technical Hub",
      location: "Panipat, Haryana",
      duration: "June 2024 - July 2024",
      type: "Internship",
      description: [
        "Designed responsive user interfaces.",
        "Created Power BI dashboards for business insights.",
        "Performed data cleaning and visualization using Excel and Power BI."
      ]
    },
  ],

  achievements: [
    {
      title: "3+ MERN Projects",
      value: "3+",
      details: "Developed production-ready MERN Stack applications.",
      icon: "coding",
    },
    {
      title: "3 Internships",
      value: "3",
      details: "Completed internships in MERN, Full Stack and Data Analytics.",
      icon: "experience",
    },
    {
      title: "Elite NPTEL Certificate",
      value: "76%",
      details: "Introduction to Internet of Things - IIT Kharagpur.",
      icon: "academic",
    },
    {
      title: "GitHub Projects",
      value: "15+",
      details: "Maintaining multiple MERN Stack repositories.",
      icon: "github",
    },
  ],
  services: [
    {
      title: "Frontend Development",
      description:
        "Building responsive React.js interfaces using modern UI/UX principles.",
      icon: "frontend",
    },
    {
      title: "Backend Development",
      description:
        "Developing scalable REST APIs using Node.js and Express.js.",
      icon: "backend",
    },
    {
      title: "MERN Stack Development",
      description:
        "Developing complete full-stack applications using MongoDB, Express.js, React.js and Node.js.",
      icon: "fullstack",
    },
    {
      title: "API Integration",
      description:
        "Integrating third-party APIs, AI services, authentication and payment gateways.",
      icon: "api",
    },
  ],
};

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isLightTheme, setIsLightTheme] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const [skills, setSkills] = useState(FALLBACK_DATA.skills);
  const [projects, setProjects] = useState(FALLBACK_DATA.projects);
  const [certifications, setCertifications] = useState(FALLBACK_DATA.certifications);
  const [experiences, setExperiences] = useState(FALLBACK_DATA.experiences);
  const [achievements, setAchievements] = useState(FALLBACK_DATA.achievements);
  const [services, setServices] = useState(FALLBACK_DATA.services);

  // Fetch from backend (gracefully falls back to local data)
  useEffect(() => {
    const fetchPortfolioData = async () => {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      try {
        const [skillsRes, projectsRes, certsRes, expRes, achRes, servRes] = await Promise.all([
          fetch(`${apiUrl}/skills`).then(r => r.ok ? r.json() : null).catch(() => null),
          fetch(`${apiUrl}/projects`).then(r => r.ok ? r.json() : null).catch(() => null),
          fetch(`${apiUrl}/certifications`).then(r => r.ok ? r.json() : null).catch(() => null),
          fetch(`${apiUrl}/experiences`).then(r => r.ok ? r.json() : null).catch(() => null),
          fetch(`${apiUrl}/achievements`).then(r => r.ok ? r.json() : null).catch(() => null),
          fetch(`${apiUrl}/services`).then(r => r.ok ? r.json() : null).catch(() => null),
        ]);

        if (skillsRes?.length) setSkills(skillsRes);
        if (projectsRes?.length) setProjects(projectsRes);
        if (certsRes?.length) setCertifications(certsRes);
        if (expRes?.length) setExperiences(expRes);
        if (achRes?.length) setAchievements(achRes);
        if (servRes?.length) setServices(servRes);

        console.log('✅ Data loaded from backend API.');
      } catch (err) {
        console.warn('⚠️ Backend unavailable — using local fallback data.', err);
      } finally {
        setTimeout(() => setIsLoading(false), 1400);
      }
    };
    fetchPortfolioData();
  }, []);

  // Theme toggle
  const toggleTheme = () => setIsLightTheme(prev => !prev);
  useEffect(() => {
    document.body.classList.toggle('light-theme', isLightTheme);
  }, [isLightTheme]);

  // Scroll reveal + active section tracking
  useEffect(() => {
    const handleScroll = () => {
      document.querySelectorAll('.reveal').forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 80) {
          el.classList.add('active');
        }
      });

      const sections = ['hero', 'about', 'skills', 'projects', 'experience',
        'certifications', 'achievements', 'services', 'contact'];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    if (!isLoading) setTimeout(handleScroll, 200);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isLoading]);

  const navigateToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <Loader isLoading={isLoading} />
      {!isLoading && (
        <>
          <ParticlesBackground isLightTheme={isLightTheme} />
          <Navbar
            isLightTheme={isLightTheme}
            toggleTheme={toggleTheme}
            activeSection={activeSection}
          />
          <main>
            <Hero onNavigate={navigateToSection} />
            <About />
            <Skills skills={skills} />
            <Projects projects={projects} />
            <Experience experiences={experiences} />
            <Certifications certifications={certifications} />
            <Achievements achievements={achievements} />
            <Services services={services} />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </>
  );
}

export default App;





