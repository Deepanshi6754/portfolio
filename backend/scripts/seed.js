const mongoose = require('mongoose');
const dotenv = require('dotenv');

const Project = require('../models/Project');
const Skill = require('../models/Skill');
const Certification = require('../models/Certification');
const Experience = require('../models/Experience');
const Achievement = require('../models/Achievement');
const Service = require('../models/Service');

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/portfolio');
    console.log('MongoDB Connected for Seeding...');

    await Promise.all([
      Project.deleteMany(),
      Skill.deleteMany(),
      Certification.deleteMany(),
      Experience.deleteMany(),
      Achievement.deleteMany(),
      Service.deleteMany(),
    ]);
    console.log('Cleared existing data.');

    const projects = [
      {
        title: 'Zenith — Full Stack E-Commerce Platform',
        description:
          'A full-stack e-commerce storefront and order management platform engineered with the MERN stack, pairing structured product browsing with authenticated user flows.',
        technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Redux', 'JWT'],
        image: '/projects/zenith.png',
        githubUrl: 'https://github.com/Deepanshi6754/zenith',
        liveUrl: 'https://zenith-ashy-eight.vercel.app/',
        featured: true,
      },
      {
        title: 'RecipeHub — Recipe Sharing Platform',
        description:
          'A community recipe application allowing users to publish, search, edit, and manage culinary recipes backed by authenticated MongoDB persistence.',
        technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST APIs'],
        image: '/projects/recipe.png',
        githubUrl: 'https://github.com/Deepanshi6754/Recipe-sharing-plateform',
        liveUrl: 'https://recipe-sharing-plateform.vercel.app/',
        featured: true,
      },
      {
        title: 'KimiChat — Chat Application',
        description:
          'A real-time MERN stack chat platform built around instant bi-directional messaging, community conversations, and AI-assisted chat interactions.',
        technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'JWT'],
        image: '/projects/kimichat.png',
        githubUrl: 'https://github.com/Deepanshi6754/kimichat',
        liveUrl: 'https://kimichat.vercel.app/',
        featured: true,
      },
    ];
    await Project.insertMany(projects);

    const skills = [
      // Frontend
      { name: 'HTML', category: 'Frontend', percentage: 100, icon: 'html5' },
      { name: 'CSS', category: 'Frontend', percentage: 100, icon: 'css3' },
      { name: 'JavaScript', category: 'Frontend', percentage: 100, icon: 'javascript' },
      { name: 'React', category: 'Frontend', percentage: 100, icon: 'react' },
      { name: 'Redux', category: 'Frontend', percentage: 100, icon: 'redux' },
      { name: 'Bootstrap', category: 'Frontend', percentage: 100, icon: 'bootstrap' },
      // Backend
      { name: 'Node.js', category: 'Backend', percentage: 100, icon: 'node' },
      { name: 'Express.js', category: 'Backend', percentage: 100, icon: 'express' },
      { name: 'REST APIs', category: 'Backend', percentage: 100, icon: 'api' },
      { name: 'JWT', category: 'Backend', percentage: 100, icon: 'jwt' },
      // Database
      { name: 'MongoDB', category: 'Database', percentage: 100, icon: 'mongodb' },
      { name: 'MySQL', category: 'Database', percentage: 100, icon: 'mysql' },
      { name: 'SQL', category: 'Database', percentage: 100, icon: 'sql' },
      // Programming
      { name: 'C++', category: 'Programming', percentage: 100, icon: 'cpp' },
      { name: 'JavaScript', category: 'Programming', percentage: 100, icon: 'javascript' },
      // Tools
      { name: 'Git', category: 'Tools', percentage: 100, icon: 'git' },
      { name: 'GitHub', category: 'Tools', percentage: 100, icon: 'github' },
      { name: 'Postman', category: 'Tools', percentage: 100, icon: 'postman' },
      { name: 'VS Code', category: 'Tools', percentage: 100, icon: 'vscode' },
      // Additional
      { name: 'Basic Power BI', category: 'Additional', percentage: 100, icon: 'powerbi' },
      { name: 'Excel', category: 'Additional', percentage: 100, icon: 'excel' },
      { name: 'Data Analytics', category: 'Additional', percentage: 100, icon: 'analytics' },
    ];
    await Skill.insertMany(skills);

    const certifications = [
      {
        title: 'Introduction to Internet of Things (Elite)',
        issuer: 'NPTEL — IIT Kharagpur',
        date: '2024',
        image: '/images/nptel.jpg',
        verifyUrl: '#',
      },
      {
        title: 'Introduction to Google Cloud Platform',
        issuer: 'Simplilearn',
        date: '2025',
        image: '/images/gcp.jpg',
        verifyUrl: '#',
      },
      {
        title: 'Spring Boot Development',
        issuer: 'ICAT',
        date: '2025',
        image: '/images/springboot.jpg',
        verifyUrl: '#',
      },
      {
        title: 'Prompt Engineering',
        issuer: 'Online Certification',
        date: '2025',
        image: '/images/gcp.jpg',
        verifyUrl: '#',
      },
    ];
    await Certification.insertMany(certifications);

    const experiences = [
      {
        role: 'MERN Stack Industrial Training',
        company: 'Excellence Technology Pvt. Ltd., Mohali',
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
        company: 'Coding Blocks, Panipat',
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
        company: 'Geeta Technical Hub, Panipat',
        duration: 'June 2024 – July 2024',
        type: 'Internship',
        description: [
          'Designed responsive user interfaces using React.js, HTML, CSS, and JavaScript.',
          'Created Power BI dashboards for business insights.',
          'Performed data cleaning and visualization using Excel and Power BI.',
        ],
      },
    ];
    await Experience.insertMany(experiences);

    const achievements = [
      {
        title: 'Three Industry Internships & Trainings',
        value: '2024 – 2026',
        details:
          'Completed practical training across MERN Stack, Full Stack Web Development, and Frontend & Data Analytics.',
        category: 'Experience',
        icon: 'experience',
      },
      {
        title: 'HackForge 2025 Hackathon',
        value: 'Participant',
        details: 'Collaborated in a team environment to build software solutions under time constraints.',
        category: 'Hackathons',
        icon: 'hackathon',
      },
      {
        title: 'NPTEL Elite Certification',
        value: '76% · IIT Kharagpur',
        details: 'Earned Elite standing in Introduction to Internet of Things.',
        category: 'Academic',
        icon: 'academic',
      },
      {
        title: 'Full-Stack MERN Deployments',
        value: 'GitHub & Vercel',
        details:
          'Built and deployed Zenith, RecipeHub — Recipe Sharing Platform, and KimiChat with REST APIs and JWT auth.',
        category: 'Coding',
        icon: 'github',
      },
    ];
    await Achievement.insertMany(achievements);

    console.log('Seeding completed successfully!');
    mongoose.connection.close();
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
