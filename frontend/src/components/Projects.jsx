// import React from 'react';
// import { ExternalLink, Code } from 'lucide-react';
// import { Github } from './BrandIcons';

// const Projects = ({ projects }) => {
//   return (
//     <section id="projects" className="section">
//       <div className="container">
//         <div className="section-header reveal">
//           <span className="section-subtitle">My Creative Works</span>
//           <h2 className="section-title">Featured Projects</h2>
//         </div>

//         <div className="projects-grid">
//           {projects.map((project, index) => (
//             <div 
//               key={project._id || index} 
//               className="project-card glass-panel reveal"
//               style={{ transitionDelay: `${index * 0.1}s` }}
//             >
//               <div className="project-image-container">
//                 <img src={project.image} alt={project.title} loading="lazy" />
//                 <div className="project-overlay"></div>
//               </div>

//               <div className="project-card-content">
//                 <h3 className="project-card-title">{project.title}</h3>
//                 <p className="project-card-desc">{project.description}</p>

//                 <div className="project-tags">
//                   {project.technologies.map((tech, i) => (
//                     <span key={i} className="project-tag">{tech}</span>
//                   ))}
//                 </div>

//                 <div className="project-links">
//                   <a 
//                     href={project.githubUrl} 
//                     target="_blank" 
//                     rel="noopener noreferrer" 
//                     className="btn btn-link"
//                     style={{ flex: 1, display: 'flex', justifyContent: 'center' }}
//                   >
//                     <Github size={16} /> GitHub
//                   </a>
//                   <a 
//                     href={project.liveUrl} 
//                     target="_blank" 
//                     rel="noopener noreferrer" 
//                     className="btn btn-primary btn-link"
//                     style={{ flex: 1, display: 'flex', justifyContent: 'center', color: 'var(--text-white)' }}
//                   >
//                     <ExternalLink size={16} /> Live Demo
//                   </a>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Projects;


import React, { useState } from "react";
import { ExternalLink, Sparkles, Layers, Code2 } from "lucide-react";
import { Github } from "./BrandIcons";

const projects = [
  {
    id: 1,
    title: "KimiChat - AI Chat Platform",
    image: "/projects/kimichat.png",
    category: "AI & Real-Time",
    badge: "MERN + Socket.IO",
    description:
      "A modern real-time chat application built with the MERN Stack featuring JWT authentication, Socket.IO messaging, AI chat integration, responsive UI, and secure user management.",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Socket.IO",
      "JWT",
      "Tailwind CSS",
    ],
    githubUrl: "https://github.com/Deepanshi6754/kimichat",
    liveUrl: "https://kimichat.vercel.app/",
  },
  {
    id: 2,
    title: "Zenith - MERN E-Commerce",
    image: "/projects/zenith.png",
    category: "Full Stack MERN",
    badge: "E-Commerce",
    description:
      "A full-stack e-commerce platform with user authentication, product catalog, shopping cart, order management, payment integration, and responsive dashboard.",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Redux",
      "JWT",
    ],
    githubUrl: "https://github.com/Deepanshi6754/zenith",
    liveUrl: "https://zenith-ashy-eight.vercel.app/",
  },
  {
    id: 3,
    title: "AI Video Generator",
    image: "/projects/video-generator.png",
    category: "AI & Web Apps",
    badge: "AI Powered",
    description:
      "AI-powered application that generates videos from user prompts using third-party AI APIs with secure backend processing and an intuitive React interface.",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "AI API",
    ],
    githubUrl: "https://github.com/Deepanshi6754/ai-video-generator",
    liveUrl: "https://ai-video-generator-iota-plum.vercel.app/",
  },
  {
    id: 4,
    title: "Recipe Sharing Platform",
    image: "/projects/recipe.png",
    category: "Full Stack MERN",
    badge: "CRUD Platform",
    description:
      "A MERN Stack application where users can create, edit, delete, search, and manage recipes with secure authentication and responsive UI.",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "REST API",
    ],
    githubUrl: "https://github.com/Deepanshi6754/Recipe-sharing-plateform",
    liveUrl: "https://recipe-sharing-plateform.vercel.app/",
  },
];

const Projects = () => {
  const [filter, setFilter] = useState("All");
  const [imgErrors, setImgErrors] = useState({});

  const filterCategories = ["All", "Full Stack MERN", "AI & Real-Time"];

  const filteredProjects = filter === "All" 
    ? projects 
    : projects.filter(p => p.category === filter || (filter === "AI & Real-Time" && (p.category.includes("AI") || p.category.includes("Real-Time"))));

  const handleImgError = (id) => {
    setImgErrors(prev => ({ ...prev, [id]: true }));
  };

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-subtitle">
            Things I've Built
          </span>

          <h2 className="section-title">
            Featured Projects
          </h2>

          <p className="section-description">
            Here are some of my full-stack applications showcasing my skills in
            MERN Stack development, REST APIs, authentication, responsive UI,
            and real-time web technologies.
          </p>

          <div className="project-filter-tabs">
            {filterCategories.map(cat => (
              <button
                key={cat}
                className={`project-tab-btn ${filter === cat ? 'active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="project-card glass-panel reveal"
              style={{
                transitionDelay: `${index * 0.1}s`,
              }}
            >
              <div className="project-image-container">
                {!imgErrors[project.id] ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    onError={() => handleImgError(project.id)}
                  />
                ) : (
                  <div className="project-fallback-graphic">
                    <Code2 size={48} style={{ color: "var(--color-primary)", opacity: 0.8 }} />
                    <span>{project.title}</span>
                  </div>
                )}

                <div className="project-badge-pill">
                  <Sparkles size={12} /> {project.badge}
                </div>

                <div className="project-overlay"></div>
              </div>

              <div className="project-card-content">
                <h3 className="project-card-title">
                  {project.title}
                </h3>

                <p className="project-card-desc">
                  {project.description}
                </p>

                <div className="project-tags">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="project-tag"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-links">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-link"
                  >
                    <Github size={16} />
                    GitHub
                  </a>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;