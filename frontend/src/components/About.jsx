import React from 'react';
import { User, GraduationCap, MapPin, Mail, Calendar, Percent } from 'lucide-react';

const About = () => {
  const education = [
    {
      degree: 'B.Tech in Computer Science Engineering',
      institution: 'Geeta University, Panipat',
      duration: '2023 – 2027',
      gpa: '8.5 / 10 CGPA'
    },
    {
      degree: 'Higher Secondary School Education (XII)',
      institution: 'DUVIC',
      duration: '2022 – 2023',
      gpa: '75.25%'
    },
    {
      degree: 'Matriculation (X)',
      institution: 'DUVIC',
      duration: '2020 – 2021',
      gpa: '86.54%'
    }
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-subtitle">Get to know me</span>
          <h2 className="section-title">About Me</h2>
        </div>

        <div className="about-grid">
          {/* Left: Intro & Objective */}
          <div className="about-intro-card glass-panel reveal">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-title)' }}>
              <User size={24} style={{ color: 'var(--color-primary)' }} />
              Who I Am
            </h3>
            <p>
              Hello! I'm <strong style={{ color: 'var(--text-title)' }}>Deepanshi</strong>, a fourth-year Computer Science Engineering student with a strong passion for building modern, responsive, and user-friendly web applications. My journey into technology began with a deep curiosity about problem-solving and software development, which gradually evolved into a dedication to creating impactful digital experiences.
            </p>
            <p>
              Over the years, I have developed expertise in the <strong style={{ color: 'var(--color-primary)' }}>MERN Stack</strong> (MongoDB, Express.js, React.js, and Node.js), enabling me to build scalable full-stack applications from concept to deployment. I enjoy writing clean, maintainable code, designing intuitive user interfaces, and continuously learning new technologies to stay ahead in the ever-evolving world of web development. I am passionate about turning ideas into real-world solutions and embracing challenges that help me grow as a developer.
            </p>

            <div className="objective-box">
              <h4>Career Objective</h4>
              <p>
                To leverage my frontend and backend engineering skills in a challenging MERN Stack / Full Stack Developer role, contributing to innovative project deliveries while continuously growing as a software engineer.
              </p>
            </div>
          </div>

          {/* Right: Education & Personal Info */}
          <div className="about-info-card glass-panel reveal reveal-delay-2">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-title)', marginBottom: '16px' }}>
              <GraduationCap size={24} style={{ color: 'var(--color-secondary)' }} />
              Education & Profile
            </h3>

            <div className="about-education">
              {education.map((edu, index) => (
                <div key={index} className="edu-item">
                  <span className="edu-duration">{edu.duration}</span>
                  <h4 className="edu-title">{edu.degree}</h4>
                  <p className="edu-inst">{edu.institution}</p>
                  <p className="edu-inst" style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '4px', fontSize: '0.85rem', color: 'var(--color-cyan)' }}>
                    <Percent size={14} /> Score: {edu.gpa}
                  </p>
                </div>
              ))}
            </div>

            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '24px', marginTop: '8px' }}>
              <h4 style={{ color: 'var(--text-title)', marginBottom: '16px', fontSize: '1.1rem' }}>Personal Info</h4>
              <div className="info-details">
                <div className="info-item">
                  <span className="info-label"><MapPin size={12} style={{ display: 'inline', marginRight: '4px' }} /> Location</span>
                  <span className="info-val">India</span>
                </div>
                <div className="info-item">
                  <span className="info-label"><Mail size={12} style={{ display: 'inline', marginRight: '4px' }} /> Email</span>
                  <span className="info-val">deepanshikalkhanday@gmail.com</span>
                </div>
                <div className="info-item">
                  <span className="info-label"><Calendar size={12} style={{ display: 'inline', marginRight: '4px' }} /> Availability</span>
                  <span className="info-val">Available for Internships</span>
                </div>
                <div className="info-item">
                  <span className="info-label"><GraduationCap size={12} style={{ display: 'inline', marginRight: '4px' }} /> Degree</span>
                  <span className="info-val">B.Tech CSE (Final Year)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
