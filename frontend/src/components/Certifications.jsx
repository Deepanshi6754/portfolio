import { ArrowUpRight } from 'lucide-react';
import Achievements from './Achievements';

const VERIFIED_CERTIFICATIONS = [
  {
    title: 'Introduction to Internet of Things',
    issuer: 'NPTEL — IIT Kharagpur',
    tag: 'Elite · 76%',
    date: '2024',
    verifyUrl: '#',
  },
  {
    title: 'Introduction to Google Cloud Platform',
    issuer: 'Simplilearn',
    tag: 'Cloud',
    date: '2025',
    verifyUrl: '#',
  },
  {
    title: 'Spring Boot Development',
    issuer: 'ICAT',
    tag: 'Backend',
    date: '2025',
    verifyUrl: '#',
  },
  {
    title: 'Prompt Engineering',
    issuer: 'Online Certification',
    tag: 'AI Workflows',
    date: '2025',
    verifyUrl: '#',
  },
];

const Certifications = ({ certifications = [], achievements = [] }) => {
  const certs =
    Array.isArray(certifications) && certifications.length > 0
      ? certifications
      : VERIFIED_CERTIFICATIONS;

  return (
    <section id="credentials" className="section-block">
      <div className="container">
        <div className="section-kicker-row reveal-item">
          <span className="section-kicker">
            <span className="section-kicker-num">05 //</span> Certifications &amp; Achievements
          </span>
          <span className="section-kicker">Verified Credentials</span>
        </div>

        <h2
          className="section-heading-xl reveal-item"
          style={{ marginBottom: 'clamp(1.5rem, 2.8vw, 2.25rem)' }}
        >
          Credentials &amp; <span className="serif-italic">milestones</span>
        </h2>

        <div className="credentials-grid">
          <div className="cert-ledger reveal-item">
            {certs.map((cert, index) => {
              const hasVerify =
                cert.verifyUrl &&
                cert.verifyUrl !== '#' &&
                cert.verifyUrl !== 'YOUR_CERTIFICATE_LINK';

              return (
                <div key={cert._id || `${cert.title}-${index}`} className="cert-ledger-row">
                  <span className="cert-num">0{index + 1}</span>
                  <div>
                    <h3 className="cert-title">{cert.title}</h3>
                    <div className="cert-issuer">{cert.issuer}</div>
                  </div>
                  <div className="cert-right">
                    {cert.tag && <span className="timeline-tag">{cert.tag}</span>}
                    <span className="cert-date">{cert.date}</span>
                    {hasVerify && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cert-link"
                      >
                        Verify <ArrowUpRight size={12} />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <Achievements achievements={achievements} />
        </div>
      </div>
    </section>
  );
};

export default Certifications;
