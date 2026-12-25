const PILLARS = [
  {
    index: '01',
    title: 'Full Stack Architecture',
    copy: 'Connecting React interfaces with structured Express.js REST APIs, MongoDB schemas, and JWT-protected routes.',
  },
  {
    index: '02',
    title: 'Structured Problem Solving',
    copy: 'Practicing Data Structures and Algorithms in C++ and JavaScript to write predictable, maintainable application logic.',
  },
  {
    index: '03',
    title: 'Applied Training',
    copy: 'Building real projects across industrial training and internships with Git, GitHub, Postman, and collaborative workflows.',
  },
];

const FACTS = [
  { label: 'Degree', value: 'B.Tech CSE (Final Year)' },
  { label: 'University', value: 'Geeta University (2023–2027)' },
  { label: 'Primary Stack', value: 'MongoDB · Express · React · Node' },
  { label: 'Focus', value: 'MERN & Full Stack Development' },
];

const HIGHLIGHTS = [
  { value: '5+', label: 'Projects Built' },
  { value: '3+', label: 'Internships & Training' },
  { value: 'MERN', label: 'Development Stack' },
  { value: '2027', label: 'Graduation Year' },
];

const About = ({ profile }) => {
  return (
    <section id="about" className="section-block">
      <div className="container">
        <div className="section-kicker-row reveal-item">
          <span className="section-kicker">
            <span className="section-kicker-num">01 //</span> About Me
          </span>
          <span className="section-kicker">Engineering Profile</span>
        </div>

        <div className="about-spread">
          <div className="reveal-item">
            <h2 className="about-lead-quote">
              I am {profile?.name || 'Deepanshi Chouhan'}, a final-year B.Tech CSE student focused on{' '}
              <em>practical, dependable</em> full-stack web development.
            </h2>

            <div className="about-body-columns">

              <p>
                I enjoy creating <strong>user-friendly interfaces</strong>, developing
                <strong> secure backend systems</strong>, and turning ideas into
                <strong> practical digital solutions</strong>. I focus on writing
                <strong>clean, maintainable code</strong>, solving real-world problems,
                and continuously improving my skills by exploring new technologies
                and building <strong>meaningful projects</strong>.
              </p>

              <p>
                With experience in <strong>Frontend Development, Data Analytics, and MERN Stack
                  Industrial Training</strong>, I have worked on <strong>REST APIs, database management,
                    JWT authentication, and responsive web design</strong> through internships and
                real-world projects.
              </p>

            </div>

            <div className="about-metrics-grid">
              {HIGHLIGHTS.map((item) => (
                <div key={item.label} className="about-metric-box">
                  <span className="about-metric-value">{item.value}</span>
                  <span className="about-metric-label">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="about-pillars-panel reveal-item">
            {PILLARS.map((pillar) => (
              <div key={pillar.index} className="pillar-row">
                <div className="pillar-index">[ {pillar.index} ]</div>
                <h3 className="pillar-title">{pillar.title}</h3>
                <p className="pillar-copy">{pillar.copy}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="about-facts-strip reveal-item">
          {FACTS.map((fact) => (
            <div key={fact.label} className="fact-cell">
              <span className="fact-label">{fact.label}</span>
              <span className="fact-value">{fact.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
