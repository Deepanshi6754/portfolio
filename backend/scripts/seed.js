const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load schemas
const Project = require('../models/Project');
const Skill = require('../models/Skill');
const Certification = require('../models/Certification');
const Experience = require('../models/Experience');
const Achievement = require('../models/Achievement');
const Service = require('../models/Service');

dotenv.config();

const seedData = async () => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/portfolio');
    console.log('MongoDB Connected for Seeding...');

    // Clear existing data
    await Project.deleteMany();
    await Skill.deleteMany();
    await Certification.deleteMany();
    await Experience.deleteMany();
    await Achievement.deleteMany();
    await Service.deleteMany();

    console.log('Cleared existing data.');

    // Seed Projects
    const projects = [
      {
        title: 'E-Commerce Website',
        description: 'A complete full-stack e-commerce marketplace featuring product search, detailed views, shopping cart, user authentication, checkout, and admin dashboard.',
        technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Redux', 'Stripe'],
        image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=600&auto=format&fit=crop&q=60',
        githubUrl: 'https://github.com/deepanshi-cse/ecommerce-mern',
        liveUrl: 'https://ecommerce-mern-live.vercel.app',
        featured: true
      },
      {
        title: 'Student Management System',
        description: 'A comprehensive academic portal for managing student records, attendance, courses, grades, and faculty allocations, including interactive dashboards.',
        technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Chart.js'],
        image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&auto=format&fit=crop&q=60',
        githubUrl: 'https://github.com/deepanshi-cse/student-management',
        liveUrl: 'https://student-portal-live.vercel.app',
        featured: true
      },
      {
        title: 'Developer Portfolio',
        description: 'A professional glassmorphism portfolio website built with the MERN stack, featuring dynamic data loading, smooth animations, and a contact form with email alerts.',
        technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Framer Motion', 'Vanilla CSS'],
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=60',
        githubUrl: 'https://github.com/deepanshi-cse/mern-portfolio',
        liveUrl: 'https://deepanshi-portfolio.vercel.app',
        featured: true
      },
      {
        title: 'Weather App',
        description: 'A sleek, real-time weather application showing current weather conditions, 7-day forecast, dynamic theme changes based on weather status, and interactive charts.',
        technologies: ['React.js', 'OpenWeather API', 'CSS Grid/Flexbox', 'JavaScript'],
        image: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=600&auto=format&fit=crop&q=60',
        githubUrl: 'https://github.com/deepanshi-cse/react-weather-app',
        liveUrl: 'https://weather-forecast-live.vercel.app',
        featured: false
      }
    ];
    await Project.insertMany(projects);
    console.log('Seeded Projects.');

    // Seed Skills
    const skills = [
      // Frontend
      { name: 'HTML5', category: 'Frontend', percentage: 95, icon: 'html5' },
      { name: 'CSS3', category: 'Frontend', percentage: 90, icon: 'css3' },
      { name: 'JavaScript', category: 'Frontend', percentage: 88, icon: 'javascript' },
      { name: 'React.js', category: 'Frontend', percentage: 85, icon: 'react' },
      { name: 'Tailwind CSS', category: 'Frontend', percentage: 85, icon: 'tailwind' },
      { name: 'Bootstrap', category: 'Frontend', percentage: 80, icon: 'bootstrap' },
      // Backend
      { name: 'Node.js', category: 'Backend', percentage: 82, icon: 'node' },
      { name: 'Express.js', category: 'Backend', percentage: 80, icon: 'express' },
      // Database
      { name: 'MongoDB', category: 'Database', percentage: 80, icon: 'mongodb' },
      { name: 'MySQL', category: 'Database', percentage: 75, icon: 'mysql' },
      // Tools
      { name: 'Git', category: 'Tools', percentage: 85, icon: 'git' },
      { name: 'GitHub', category: 'Tools', percentage: 88, icon: 'github' },
      { name: 'VS Code', category: 'Tools', percentage: 90, icon: 'vscode' },
      { name: 'Postman', category: 'Tools', percentage: 80, icon: 'postman' }
    ];
    await Skill.insertMany(skills);
    console.log('Seeded Skills.');

    // Seed Certifications
    const certifications = [
      {
        title: 'IoT Certification',
        issuer: 'NPTEL (IIT Kharagpur)',
        date: 'July - Oct 2024',
        image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&auto=format&fit=crop&q=60',
        verifyUrl: 'https://nptel.ac.in/'
      },
      {
        title: 'Web Development Certification',
        issuer: 'Udemy / Coursera',
        date: 'Jan - April 2024',
        image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop&q=60',
        verifyUrl: '#'
      },
      {
        title: 'Java Programming Certification',
        issuer: 'Oracle / InfoSys Springboard',
        date: 'Nov - Dec 2023',
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=60',
        verifyUrl: '#'
      }
    ];
    await Certification.insertMany(certifications);
    console.log('Seeded Certifications.');

    // Seed Experiences
    const experiences = [
      {
        role: 'MERN Stack Developer Intern',
        company: 'WebTech Solutions',
        duration: 'Jan 2025 - Present',
        type: 'Internship',
        description: [
          'Developed responsive frontend UI components using React.js and CSS modules.',
          'Built RESTful API endpoints using Node.js and Express.js.',
          'Implemented user authentication, routing, and database integrations with MongoDB.',
          'Collaborated with senior developers through Git and GitHub workflows.'
        ]
      },
      {
        role: 'Full Stack Development Training',
        company: 'EdTech Academy',
        duration: 'June 2024 - Dec 2024',
        type: 'Training',
        description: [
          'Underwent intensive 6-month classroom and hands-on training in full stack web technologies.',
          'Built multiple frontend and MERN projects covering e-commerce, portfolios, and utility apps.',
          'Mastered database designing with MongoDB and MySQL.',
          'Learned clean coding practices, MVC architecture, and API design.'
        ]
      },
      {
        role: 'B.Tech in Computer Science Engineering',
        company: 'CSE Department, University Institute of Technology',
        duration: '2022 - 2026',
        type: 'Education',
        description: [
          '4th Year Computer Science Engineering Student.',
          'Acquired strong foundations in Data Structures & Algorithms, OOPs, Database Management Systems, and Computer Networks.',
          'Active member of the Coding Club and Web Development Cell.',
          'Maintaining a CGPA of 8.5/10.'
        ]
      }
    ];
    await Experience.insertMany(experiences);
    console.log('Seeded Experiences.');

    // Seed Achievements
    const achievements = [
      {
        title: 'LeetCode Problem Solving',
        value: '200+',
        details: 'Solved over 200 coding challenges in Data Structures & Algorithms (Java & JS).',
        category: 'Coding',
        icon: 'leetcode'
      },
      {
        title: 'Hackathon Finalist',
        value: 'Top 10',
        details: 'Secured Top 10 rank in university-level Smart India Hackathon internal rounds.',
        category: 'Hackathons',
        icon: 'hackathon'
      },
      {
        title: 'Academic CGPA',
        value: '8.5 / 10',
        details: 'Maintained a strong academic record throughout the engineering semesters.',
        category: 'Academic',
        icon: 'academic'
      },
      {
        title: 'GitHub Contributions',
        value: '500+ Commits',
        details: 'Active open-source contributions and hobby project repositories.',
        category: 'Coding',
        icon: 'github'
      }
    ];
    await Achievement.insertMany(achievements);
    console.log('Seeded Achievements.');

    // Seed Services
    const services = [
      {
        title: 'Frontend Development',
        description: 'Creating high-fidelity, interactive, and responsive web layouts using React.js, Tailwind CSS, and CSS3.',
        icon: 'frontend'
      },
      {
        title: 'Backend Development',
        description: 'Developing highly efficient, secure REST APIs and middleware components with Node.js and Express.js.',
        icon: 'backend'
      },
      {
        title: 'Full Stack Development',
        description: 'Designing end-to-end applications from database schemas to client-side layouts using MERN technologies.',
        icon: 'fullstack'
      },
      {
        title: 'API Development & Integration',
        description: 'Structuring clean and standardized API endpoints and integrating third-party APIs (Stripe, Weather, Auth).',
        icon: 'api'
      }
    ];
    await Service.insertMany(services);
    console.log('Seeded Services.');

    console.log('Seeding completed successfully!');
    mongoose.connection.close();
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
