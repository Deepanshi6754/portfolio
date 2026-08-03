import React from 'react';
import { Award, ShieldCheck, Calendar, ExternalLink } from 'lucide-react';

const Certifications = ({ certifications }) => {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-subtitle">Verified Credentials</span>
          <h2 className="section-title">Certifications</h2>
        </div>

        <div className="cert-grid">
          {certifications.map((cert, index) => (
            <div 
              key={cert._id || index} 
              className="cert-card glass-panel reveal"
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className="cert-image-container">
                <img src={cert.image} alt={cert.title} loading="lazy" />
              </div>
              
              <div className="cert-info">
                <span className="cert-issuer">{cert.issuer}</span>
                <h3 className="cert-card-title">{cert.title}</h3>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '4px' }}>
                  <Calendar size={14} />
                  <span>{cert.date}</span>
                </div>
                
                <a 
                  href={cert.verifyUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="cert-verify-link"
                >
                  <ShieldCheck size={18} /> Verify Credential <ExternalLink size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
