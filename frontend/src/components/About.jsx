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
                Pursuing my <strong>B.Tech in Computer Science and Engineering</strong> at{' '}
                <strong>Geeta University (2023–2027)</strong>, I focus on turning ideas into
                complete web applications using <strong>React</strong>, <strong>Node.js</strong>,{' '}
                <strong>Express.js</strong>, and <strong>MongoDB</strong>.
              </p>
              <p>
                Across my internships, industrial training, and personal projects, I have worked
                on both client state and server architecture—designing responsive layouts,
                building <strong>RESTful APIs</strong>, modeling MongoDB and SQL data, and securing
                user flows with <strong>JWT authentication</strong>.
              </p>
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
