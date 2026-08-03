// import React from 'react';
// import { ArrowUp, Terminal } from 'lucide-react';
// import { Github, Linkedin, Instagram } from './BrandIcons';

// const Footer = () => {
//   const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

//   const navLinks = [
//     { id: 'about', name: 'About' },
//     { id: 'skills', name: 'Skills' },
//     { id: 'projects', name: 'Projects' },
//     { id: 'experience', name: 'Experience' },
//     { id: 'contact', name: 'Contact' },
//   ];

//   const scrollTo = (id) => {
//     const el = document.getElementById(id);
//     if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
//   };

//   return (
//     <footer className="footer">
//       <div className="container">
//         {/* Top Row */}
//         <div className="footer-top">
//           <div className="footer-brand">
//             <div className="footer-logo gradient-text">
//               <Terminal size={20} style={{ color: 'var(--color-primary)' }} />
//               &lt;Deepanshi /&gt;
//             </div>
//             <p className="footer-tagline">
//               MERN Stack Developer · Full Stack Engineer · CSE Student
//             </p>
//             <div className="contact-social-links" style={{ gap: '8px', marginTop: '12px' }}>
//               <a href="https://github.com/Deepanshi6754" target="_blank" rel="noopener noreferrer" className="social-circle-btn" style={{ width: '38px', height: '38px' }} aria-label="GitHub">
//                 <Github size={16} />
//               </a>
//               <a href="https://www.linkedin.com/in/deepanshichouhan/" target="_blank" rel="noopener noreferrer" className="social-circle-btn" style={{ width: '38px', height: '38px' }} aria-label="LinkedIn">
//                 <Linkedin size={16} />
//               </a>
//               <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-circle-btn" style={{ width: '38px', height: '38px' }} aria-label="Instagram">
//                 <Instagram size={16} />
//               </a>
//             </div>
//           </div>

//           <div className="footer-nav-links">
//             <h5 className="footer-nav-title">Navigation</h5>
//             {navLinks.map(link => (
//               <button
//                 key={link.id}
//                 onClick={() => scrollTo(link.id)}
//                 className="footer-nav-link"
//               >
//                 {link.name}
//               </button>
//             ))}
//           </div>

//           <div className="footer-contact-info">
//             <h5 className="footer-nav-title">Contact</h5>
//             <p className="footer-contact-item">📧 deepanshikalkhandya@gmail.com</p>
//             <p className="footer-contact-item">📞 +91 7017874148</p>
//             <p className="footer-contact-item">📍 Shamli, UP, India</p>
//             <a
//               href="/resume.html"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="btn btn-primary"
//               style={{ marginTop: '12px', padding: '8px 20px', fontSize: '0.82rem' }}
//             >
//               View Resume
//             </a>
//           </div>
//         </div>

//         {/* Bottom Row */}
//         <div className="footer-container" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '20px', marginTop: '20px' }}>
//           <p className="footer-copy">
//             © {new Date().getFullYear()} <strong>Deepanshi</strong>. All Rights Reserved. · Built with <span style={{ color: 'var(--color-primary)' }}>MERN Stack</span> ⚡
//           </p>
//           <button className="back-to-top-btn" onClick={scrollToTop} title="Back to Top" aria-label="Back to top" style={{ width: '38px', height: '38px' }}>
//             <ArrowUp size={16} />
//           </button>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;


import React from "react";
import { ArrowUp, Terminal, Mail } from "lucide-react";
import { Github, Linkedin } from "./BrandIcons";

const Footer = () => {
  const scrollToTop = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

  const navLinks = [
    { id: "about", name: "About" },
    { id: "skills", name: "Skills" },
    { id: "projects", name: "Projects" },
    { id: "experience", name: "Experience" },
    { id: "contact", name: "Contact" },
  ];

  const scrollTo = (id) => {
    const el = document.getElementById(id);

    if (el) {
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="footer">
      <div className="container">

        {/* Top */}

        <div className="footer-top">

          {/* Brand */}

          <div className="footer-brand">

            <div className="footer-logo gradient-text">
              <Terminal
                size={20}
                style={{ color: "var(--color-primary)" }}
              />
              &lt;Deepanshi Chouhan /&gt;
            </div>

            <p className="footer-tagline">
              MERN Stack Developer • Full Stack Engineer • CSE Student
            </p>

            <p
              style={{
                marginTop: "14px",
                lineHeight: "1.8",
                color: "var(--text-secondary)",
                maxWidth: "340px",
              }}
            >
              Passionate about building scalable full-stack web
              applications using modern technologies and solving
              real-world problems through clean, efficient, and
              user-friendly software.
            </p>

            <div
              className="contact-social-links"
              style={{
                gap: "10px",
                marginTop: "18px",
              }}
            >
              <a
                href="https://github.com/Deepanshi6754"
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle-btn"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>

              <a
                href="https://www.linkedin.com/in/deepanshichouhan/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle-btn"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>

              <a
                href="mailto:deepanshikalkhanday@gmail.com"
                className="social-circle-btn"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Navigation */}

          <div className="footer-nav-links">

            <h5 className="footer-nav-title">
              Quick Links
            </h5>

            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="footer-nav-link"
              >
                {link.name}
              </button>
            ))}

          </div>

          {/* Contact */}

          <div className="footer-contact-info">

            <h5 className="footer-nav-title">
              Contact
            </h5>

            <p className="footer-contact-item">
              <strong>Email:</strong>
              <br />
              deepanshikalkhanday@gmail.com
            </p>

            <p className="footer-contact-item">
              <strong>Phone:</strong>
              <br />
              +91 7017874148
            </p>

            <p className="footer-contact-item">
              <strong>Location:</strong>
              <br />
              Shamli, Uttar Pradesh, India
            </p>

            <a
              href="/resume.html"
              download
              className="btn btn-primary"
              style={{
                marginTop: "15px",
                padding: "10px 22px",
              }}
            >
              Download Resume
            </a>

          </div>

        </div>

        {/* Bottom */}

        <div
          className="footer-container"
          style={{
            borderTop: "1px solid var(--border-color)",
            paddingTop: "22px",
            marginTop: "30px",
          }}
        >

          <p className="footer-copy">
            © {new Date().getFullYear()}{" "}
            <strong>Deepanshi Chouhan</strong>.
            <br />
            Designed & Developed using React.js • JavaScript • CSS
          </p>

          <button
            className="back-to-top-btn"
            onClick={scrollToTop}
            title="Back to Top"
            aria-label="Back to top"
          >
            <ArrowUp size={18} />
          </button>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
