// import React from 'react';
// import { Monitor, Server, Cpu, Link2, HelpCircle } from 'lucide-react';

// const Services = ({ services }) => {
//   const getServiceIcon = (iconName) => {
//     switch (iconName.toLowerCase()) {
//       case 'frontend':
//         return <Monitor size={28} />;
//       case 'backend':
//         return <Server size={28} />;
//       case 'fullstack':
//         return <Cpu size={28} />;
//       case 'api':
//         return <Link2 size={28} />;
//       default:
//         return <HelpCircle size={28} />;
//     }
//   };

//   return (
//     <section id="services" className="section">
//       <div className="container">
//         <div className="section-header reveal">
//           <span className="section-subtitle">What I offer</span>
//           <h2 className="section-title">My Services</h2>
//         </div>

//         <div className="services-grid">
//           {services.map((service, index) => (
//             <div 
//               key={service._id || index} 
//               className="service-card glass-panel reveal"
//               style={{ transitionDelay: `${index * 0.08}s` }}
//             >
//               <div className="service-icon-wrapper">
//                 {getServiceIcon(service.icon)}
//               </div>
//               <h3 className="service-card-title">{service.title}</h3>
//               <p className="service-desc">{service.description}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Services;


import React from "react";
import {
  Monitor,
  Server,
  Database,
  Smartphone,
  ShieldCheck,
  Cloud,
} from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: <Monitor size={34} />,
      title: "Frontend Development",
      description:
        "Build modern, responsive, and interactive user interfaces using React.js, JavaScript, HTML5, CSS3, Bootstrap, and Tailwind CSS.",
    },
    {
      icon: <Server size={34} />,
      title: "Backend Development",
      description:
        "Develop secure and scalable REST APIs with Node.js, Express.js, JWT Authentication, bcrypt, and middleware architecture.",
    },
    {
      icon: <Database size={34} />,
      title: "Database Design",
      description:
        "Design and manage MongoDB and MySQL databases with optimized queries, schema design, and CRUD operations.",
    },
    {
      icon: <Smartphone size={34} />,
      title: "Responsive Web Design",
      description:
        "Create fully responsive websites that provide seamless experiences across desktop, tablet, and mobile devices.",
    },
    {
      icon: <ShieldCheck size={34} />,
      title: "Authentication & Security",
      description:
        "Implement secure login systems using JWT, bcrypt password hashing, protected routes, and role-based access control.",
    },
    {
      icon: <Cloud size={34} />,
      title: "Deployment & Version Control",
      description:
        "Deploy applications using Vercel and Render while managing projects efficiently with Git and GitHub.",
    },
  ];

  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-subtitle">
            What I Do
          </span>

          <h2 className="section-title">
            Areas of Expertise
          </h2>

          <p className="section-description">
            I specialize in building modern full-stack web applications using
            the MERN Stack, focusing on clean code, performance, scalability,
            and user experience.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card glass-panel reveal"
              style={{
                transitionDelay: `${index * 0.08}s`,
              }}
            >
              <div className="service-icon-wrapper">
                {service.icon}
              </div>

              <h3 className="service-card-title">
                {service.title}
              </h3>

              <p className="service-desc">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;