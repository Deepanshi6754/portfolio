import React from 'react';
import { Calendar, Briefcase, Award } from 'lucide-react';

const Experience = ({ experiences }) => {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-subtitle">Work & Training history</span>
          <h2 className="section-title">Experience</h2>
        </div>

        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <div key={exp._id || index} className="timeline-item reveal">
              <div className="timeline-dot">
                {exp.type === 'Internship' ? <Briefcase size={12} style={{ color: 'var(--color-primary)' }} /> : <Award size={12} style={{ color: 'var(--color-secondary)' }} />}
              </div>

              <div className="timeline-card glass-panel">
                <div className="timeline-header">
                  <div className="timeline-role-info">
                    <h3>{exp.role}</h3>
                    <div className="timeline-company">{exp.company}</div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
                    <span className="timeline-badge">{exp.type}</span>
                    <span className="timeline-duration" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Calendar size={14} /> {exp.duration}
                    </span>
                  </div>
                </div>

                <ul className="timeline-desc">
                  {exp.description.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
