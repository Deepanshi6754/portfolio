// import React, { useState, useEffect } from 'react';
// import Loader from './components/Loader';
// import ParticlesBackground from './components/ParticlesBackground';
// import Navbar from './components/Navbar';
// import Hero from './components/Hero';
// import About from './components/About';
// import Skills from './components/Skills';
// import Projects from './components/Projects';
// import Experience from './components/Experience';
// import Certifications from './components/Certifications';
// import Achievements from './components/Achievements';
// import Services from './components/Services';
// import Contact from './components/Contact';
// import Footer from './components/Footer';

// // ============================================================
// //  LOCAL FALLBACK DATA (used when backend is not connected)
// // ============================================================
// const FALLBACK_DATA = {
//   skills: [
//     { name: 'HTML5',        category: 'Frontend',  percentage: 95, icon: 'html5' },
//     { name: 'CSS3',         category: 'Frontend',  percentage: 90, icon: 'css3' },
//     { name: 'JavaScript',   category: 'Frontend',  percentage: 88, icon: 'javascript' },
//     { name: 'React.js',     category: 'Frontend',  percentage: 85, icon: 'react' },
//     { name: 'Tailwind CSS', category: 'Frontend',  percentage: 85, icon: 'tailwind' },
//     { name: 'Bootstrap',    category: 'Frontend',  percentage: 80, icon: 'bootstrap' },
//     { name: 'Node.js',      category: 'Backend',   percentage: 82, icon: 'node' },
//     { name: 'Express.js',   category: 'Backend',   percentage: 80, icon: 'express' },
//     { name: 'MongoDB',      category: 'Database',  percentage: 80, icon: 'mongodb' },
//     { name: 'MySQL',        category: 'Database',  percentage: 75, icon: 'mysql' },
//     { name: 'Git',          category: 'Tools',     percentage: 85, icon: 'git' },
//     { name: 'GitHub',       category: 'Tools',     percentage: 88, icon: 'github' },
//     { name: 'VS Code',      category: 'Tools',     percentage: 90, icon: 'vscode' },
//     { name: 'Postman',      category: 'Tools',     percentage: 80, icon: 'postman' },
//   ],

//   projects: [
//     {
//       title: 'E-Commerce Website',
//       description: 'A complete full-stack e-commerce marketplace featuring product search, detailed views, shopping cart, user authentication, checkout, and admin dashboard.',
//       technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Redux', 'Stripe'],
//       image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=600&auto=format&fit=crop&q=60',
//       githubUrl: 'https://github.com/deepanshi-cse/ecommerce-mern',
//       liveUrl: 'https://ecommerce-mern-live.vercel.app'
//     },
//     {
//       title: 'Student Management System',
//       description: 'A comprehensive academic portal for managing student records, attendance, courses, grades, and faculty allocations, including interactive dashboards.',
//       technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Chart.js'],
//       image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&auto=format&fit=crop&q=60',
//       githubUrl: 'https://github.com/deepanshi-cse/student-management',
//       liveUrl: 'https://student-portal-live.vercel.app'
//     },
//     {
//       title: 'Developer Portfolio',
//       description: 'A professional glassmorphism portfolio website built with the MERN stack, featuring dynamic data loading, smooth animations, and a contact form with email alerts.',
//       technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Framer Motion', 'Vanilla CSS'],
//       image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=60',
//       githubUrl: 'https://github.com/deepanshi-cse/mern-portfolio',
//       liveUrl: 'https://deepanshi-portfolio.vercel.app'
//     },
//     {
//       title: 'Weather App',
//       description: 'A sleek, real-time weather application showing current weather conditions, 7-day forecast, dynamic theme changes based on weather status, and interactive charts.',
//       technologies: ['React.js', 'OpenWeather API', 'CSS Grid/Flexbox', 'JavaScript'],
//       image: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=600&auto=format&fit=crop&q=60',
//       githubUrl: 'https://github.com/deepanshi-cse/react-weather-app',
//       liveUrl: 'https://weather-forecast-live.vercel.app'
//     },
//   ],

//   certifications: [
//     {
//       title: 'IoT Certification',
//       issuer: 'NPTEL (IIT Kharagpur)',
//       date: 'July – Oct 2024',
//       image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&auto=format&fit=crop&q=60',
//       verifyUrl: 'https://nptel.ac.in/'
//     },
//     {
//       title: 'Web Development Certification',
//       issuer: 'Udemy / Coursera',
//       date: 'Jan – April 2024',
//       image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop&q=60',
//       verifyUrl: '#'
//     },
//     {
//       title: 'Java Programming Certification',
//       issuer: 'Oracle / InfoSys Springboard',
//       date: 'Nov – Dec 2023',
//       image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=60',
//       verifyUrl: '#'
//     },
//   ],

//   experiences: [
//     {
//       role: 'MERN Stack Developer Intern',
//       company: 'WebTech Solutions',
//       duration: 'Jan 2025 – Present',
//       type: 'Internship',
//       description: [
//         'Developed responsive frontend UI components using React.js and CSS modules.',
//         'Built RESTful API endpoints using Node.js and Express.js.',
//         'Implemented user authentication, routing, and database integrations with MongoDB.',
//         'Collaborated with senior developers through Git and GitHub workflows.',
//       ]
//     },
//     {
//       role: 'Full Stack Development Training',
//       company: 'EdTech Academy',
//       duration: 'June 2024 – Dec 2024',
//       type: 'Training',
//       description: [
//         'Underwent intensive 6-month classroom and hands-on training in full stack web technologies.',
//         'Built multiple frontend and MERN projects covering e-commerce, portfolios, and utility apps.',
//         'Mastered database designing with MongoDB and MySQL.',
//         'Learned clean coding practices, MVC architecture, and API design.',
//       ]
//     },
//     {
//       role: 'B.Tech in Computer Science Engineering',
//       company: 'CSE Department, University Institute of Technology',
//       duration: '2022 – 2026',
//       type: 'Education',
//       description: [
//         '4th Year Computer Science Engineering Student.',
//         'Acquired strong foundations in Data Structures & Algorithms, OOPs, DBMS, and Computer Networks.',
//         'Active member of the Coding Club and Web Development Cell.',
//         'Maintaining a CGPA of 8.5/10.',
//       ]
//     },
//   ],

//   achievements: [
//     {
//       title: 'LeetCode Problem Solving',
//       value: '200+',
//       details: 'Solved over 200 coding challenges in Data Structures & Algorithms (Java & JS).',
//       category: 'Coding',
//       icon: 'leetcode'
//     },
//     {
//       title: 'Hackathon Finalist',
//       value: 'Top 10',
//       details: 'Secured Top 10 rank in university-level Smart India Hackathon internal rounds.',
//       category: 'Hackathons',
//       icon: 'hackathon'
//     },
//     {
//       title: 'Academic CGPA',
//       value: '8.5 / 10',
//       details: 'Maintained a strong academic record throughout the engineering semesters.',
//       category: 'Academic',
//       icon: 'academic'
//     },
//     {
//       title: 'GitHub Contributions',
//       value: '500+ Commits',
//       details: 'Active open-source contributions and hobby project repositories.',
//       category: 'Coding',
//       icon: 'github'
//     },
//   ],

//   services: [
//     {
//       title: 'Frontend Development',
//       description: 'Creating high-fidelity, interactive, and responsive web layouts using React.js, Tailwind CSS, and CSS3.',
//       icon: 'frontend'
//     },
//     {
//       title: 'Backend Development',
//       description: 'Developing highly efficient, secure REST APIs and middleware components with Node.js and Express.js.',
//       icon: 'backend'
//     },
//     {
//       title: 'Full Stack Development',
//       description: 'Designing end-to-end applications from database schemas to client-side layouts using MERN technologies.',
//       icon: 'fullstack'
//     },
//     {
//       title: 'API Development & Integration',
//       description: 'Structuring clean and standardized API endpoints and integrating third-party APIs (Stripe, Weather, Auth).',
//       icon: 'api'
//     },
//   ],
// };

// function App() {
//   const [isLoading, setIsLoading]       = useState(true);
//   const [isLightTheme, setIsLightTheme] = useState(false);
//   const [activeSection, setActiveSection] = useState('hero');

//   const [skills,         setSkills]         = useState(FALLBACK_DATA.skills);
//   const [projects,       setProjects]       = useState(FALLBACK_DATA.projects);
//   const [certifications, setCertifications] = useState(FALLBACK_DATA.certifications);
//   const [experiences,    setExperiences]    = useState(FALLBACK_DATA.experiences);
//   const [achievements,   setAchievements]   = useState(FALLBACK_DATA.achievements);
//   const [services,       setServices]       = useState(FALLBACK_DATA.services);

//   // Fetch from backend (gracefully falls back to local data)
//   useEffect(() => {
//     const fetchPortfolioData = async () => {
//       const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
//       try {
//         const [skillsRes, projectsRes, certsRes, expRes, achRes, servRes] = await Promise.all([
//           fetch(`${apiUrl}/skills`).then(r => r.ok ? r.json() : null).catch(() => null),
//           fetch(`${apiUrl}/projects`).then(r => r.ok ? r.json() : null).catch(() => null),
//           fetch(`${apiUrl}/certifications`).then(r => r.ok ? r.json() : null).catch(() => null),
//           fetch(`${apiUrl}/experiences`).then(r => r.ok ? r.json() : null).catch(() => null),
//           fetch(`${apiUrl}/achievements`).then(r => r.ok ? r.json() : null).catch(() => null),
//           fetch(`${apiUrl}/services`).then(r => r.ok ? r.json() : null).catch(() => null),
//         ]);

//         if (skillsRes?.length)         setSkills(skillsRes);
//         if (projectsRes?.length)       setProjects(projectsRes);
//         if (certsRes?.length)          setCertifications(certsRes);
//         if (expRes?.length)            setExperiences(expRes);
//         if (achRes?.length)            setAchievements(achRes);
//         if (servRes?.length)           setServices(servRes);

//         console.log('✅ Data loaded from backend API.');
//       } catch (err) {
//         console.warn('⚠️ Backend unavailable — using local fallback data.', err);
//       } finally {
//         setTimeout(() => setIsLoading(false), 1400);
//       }
//     };
//     fetchPortfolioData();
//   }, []);

//   // Theme toggle
//   const toggleTheme = () => setIsLightTheme(prev => !prev);
//   useEffect(() => {
//     document.body.classList.toggle('light-theme', isLightTheme);
//   }, [isLightTheme]);

//   // Scroll reveal + active section tracking
//   useEffect(() => {
//     const handleScroll = () => {
//       document.querySelectorAll('.reveal').forEach(el => {
//         if (el.getBoundingClientRect().top < window.innerHeight - 80) {
//           el.classList.add('active');
//         }
//       });

//       const sections = ['hero', 'about', 'skills', 'projects', 'experience',
//                         'certifications', 'achievements', 'services', 'contact'];
//       for (const id of sections) {
//         const el = document.getElementById(id);
//         if (el) {
//           const rect = el.getBoundingClientRect();
//           if (rect.top <= 120 && rect.bottom >= 120) {
//             setActiveSection(id);
//             break;
//           }
//         }
//       }
//     };

//     window.addEventListener('scroll', handleScroll, { passive: true });
//     if (!isLoading) setTimeout(handleScroll, 200);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, [isLoading]);

//   const navigateToSection = (id) => {
//     const el = document.getElementById(id);
//     if (el) {
//       window.scrollTo({
//         top: el.getBoundingClientRect().top + window.scrollY - 80,
//         behavior: 'smooth'
//       });
//     }
//   };

//   return (
//     <>
//       <Loader isLoading={isLoading} />
//       {!isLoading && (
//         <>
//           <ParticlesBackground isLightTheme={isLightTheme} />
//           <Navbar
//             isLightTheme={isLightTheme}
//             toggleTheme={toggleTheme}
//             activeSection={activeSection}
//           />
//           <main>
//             <Hero onNavigate={navigateToSection} />
//             <About />
//             <Skills skills={skills} />
//             <Projects projects={projects} />
//             <Experience experiences={experiences} />
//             <Certifications certifications={certifications} />
//             <Achievements achievements={achievements} />
//             <Services services={services} />
//             <Contact />
//           </main>
//           <Footer />
//         </>
//       )}
//     </>
//   );
// }

// export default App;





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





