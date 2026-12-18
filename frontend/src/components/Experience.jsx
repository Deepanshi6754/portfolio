const EDUCATION = [
  {
    period: '2023 – 2027',
    degree: 'B.Tech in Computer Science & Engineering',
    school: 'Geeta University, Panipat',
    score: '8.5 / 10 CGPA',
  },
  {
    period: '2022 – 2023',
    degree: 'Higher Secondary Education (XII)',
    school: 'DUVIC',
    score: '75.25%',
  },
  {
    period: '2020 – 2021',
    degree: 'Secondary Education (X)',
    school: 'DUVIC',
    score: '86.54%',
  },
];

const DEFAULT_EXPERIENCES = [
  {
    role: 'MERN Stack Industrial Training',
    company: 'Excellence Technology Pvt. Ltd.',
    location: 'Mohali, Punjab',
    duration: 'June 2026 – July 2026',
    type: 'Industrial Training',
    description: [
      'Developed scalable MERN Stack web applications using React, Node.js, Express.js, and MongoDB.',
      'Built secure REST APIs using JWT authentication and bcrypt password hashing.',
      'Integrated MongoDB schemas with structured backend architecture and Git/GitHub collaboration.',
    ],
  },
  {
    role: 'Full Stack Development Training',
    company: 'Coding Blocks',
    location: 'Panipat, Haryana',
    duration: 'June 2025 – July 2025',
    type: 'Training',
    description: [
      'Built responsive full-stack web interfaces with React.',
      'Developed and integrated RESTful APIs using Node.js and Express.js.',
      'Integrated frontend and backend modules following MVC architecture.',
    ],
  },
  {
    role: 'Frontend & Data Analytics Internship',
    company: 'Geeta Technical Hub',
    location: 'Panipat, Haryana',
    duration: 'June 2024 – July 2024',
    type: 'Internship',
    description: [
      'Designed responsive user interfaces using React, HTML, CSS, and JavaScript.',
      'Created Power BI dashboards for structured reporting and business insights.',
      'Performed data cleaning and visualization workflows using Excel and Power BI.',
    ],
  },
];

const Experience = ({ experiences = [] }) => {
  const items = Array.isArray(experiences) && experiences.length > 0
    ? experiences
    : DEFAULT_EXPERIENCES;

  return (
    <section id="experience" className="section-block">
      <div className="container">
        <div className="section-kicker-row reveal-item">
          <span className="section-kicker">
            <span className="section-kicker-num">04 //</span> Experience &amp; Education
          </span>
          <span className="section-kicker">Training &amp; Academic Record</span>
        </div>

        <h2 className="section-heading-xl reveal-item" style={{ marginBottom: 'clamp(1.5rem, 2.8vw, 2.25rem)' }}>
          Training in practice, <span className="serif-italic">grounded</span> in CS fundamentals
        </h2>

        <div className="journey-grid">
          {/* Left Track: Internships & Industrial Training */}
          <div className="reveal-item">
            <div className="journey-col-head">
              <span>Internships &amp; Training</span>
              <span>0{items.length} Entries</span>
            </div>

            <div className="timeline-rail">
              {items.map((exp, idx) => (
                <article key={exp._id || `${exp.company}-${idx}`} className="timeline-entry">
                  <span className="timeline-marker" aria-hidden="true" />
                  <div className="timeline-meta-top">
                    <span className="timeline-date">{exp.duration}</span>
                    {exp.type && <span className="timeline-tag">{exp.type}</span>}
                  </div>
                  <h3 className="timeline-role">{exp.role}</h3>
                  <div className="timeline-org">
                    {exp.company}
                    {exp.location ? ` · ${exp.location}` : ''}
                  </div>
                  {Array.isArray(exp.description) && (
                    <ul className="timeline-bullets">
                      {exp.description.map((bullet, i) => (
                        <li key={i}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </div>

          {/* Right Track: Education */}
          <div className="reveal-item">
            <div className="journey-col-head">
              <span>Academic Timeline</span>
              <span>2020 – 2027</span>
            </div>

            <div className="education-ledger">
              {EDUCATION.map((edu) => (
                <div key={edu.degree} className="edu-row">
                  <div className="edu-period">{edu.period}</div>
                  <h3 className="edu-degree">{edu.degree}</h3>
                  <div className="edu-school">{edu.school}</div>
                  {edu.score && <span className="edu-score">{edu.score}</span>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
