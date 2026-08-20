import React, { useState } from 'react';
import { Award, ShieldCheck, Calendar, ExternalLink, CheckCircle } from 'lucide-react';

const Certifications = ({ certifications }) => {
  const [imgErrors, setImgErrors] = useState({});

  const handleImgError = (idx) => {
    setImgErrors(prev => ({ ...prev, [idx]: true }));
  };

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
                {!imgErrors[index] ? (
                  <img 
                    src={cert.image} 
                    alt={cert.title} 
                    loading="lazy" 
                    onError={() => handleImgError(index)} 
                  />
                ) : (
                  <div className="cert-fallback-graphic">
                    <Award size={40} style={{ color: "var(--color-secondary)" }} />
                    <span className="cert-fallback-title">{cert.title}</span>
                  </div>
                )}
                <div className="cert-badge-floating">
                  <CheckCircle size={14} /> Verified
                </div>
              </div>
              
              <div className="cert-info">
                <span className="cert-issuer">{cert.issuer}</span>
                <h3 className="cert-card-title">{cert.title}</h3>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '4px' }}>
                  <Calendar size={14} />
                  <span>{cert.date}</span>
                </div>
                
                {cert.verifyUrl && cert.verifyUrl !== '#' && (
                  <a 
                    href={cert.verifyUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="cert-verify-link"
                  >
                    <ShieldCheck size={18} /> Verify Credential <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;

