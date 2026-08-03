import React, { useState, useEffect, useRef } from 'react';
import { Code, Server, Database, Terminal } from 'lucide-react';

const Skills = ({ skills }) => {
  const [activeTab, setActiveTab] = useState('All');
  const [animatedBars, setAnimatedBars] = useState({});
  const gridRef = useRef(null);

  const categories = ['All', 'Frontend', 'Backend', 'Database', 'Tools'];

  const filteredSkills = activeTab === 'All'
    ? skills
    : skills.filter(skill => skill.category === activeTab);

  // IntersectionObserver — trigger bar animation when grid enters viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const newBars = {};
            filteredSkills.forEach((skill, idx) => {
              newBars[`${skill.name}-${idx}`] = true;
            });
            setAnimatedBars(newBars);
          }
        });
      },
      { threshold: 0.1 }
    );

    const el = gridRef.current;
    if (el) observer.observe(el);
    return () => { if (el) observer.unobserve(el); };
  }, [filteredSkills]);

  // Re-trigger when tab changes
  useEffect(() => {
    setAnimatedBars({});
    setTimeout(() => {
      const newBars = {};
      filteredSkills.forEach((skill, idx) => {
        newBars[`${skill.name}-${idx}`] = true;
      });
      setAnimatedBars(newBars);
    }, 100);
  }, [activeTab]);

  const getSkillIcon = (iconName) => {
    switch (iconName?.toLowerCase()) {
      case 'html5': case 'css3': case 'javascript': case 'react': case 'tailwind': case 'bootstrap':
        return <Code size={18} />;
      case 'node': case 'express': case 'cpp':
        return <Server size={18} />;
      case 'mongodb': case 'mysql':
        return <Database size={18} />;
      default:
        return <Terminal size={18} />;
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Frontend': return 'var(--color-primary)';
      case 'Backend': return 'var(--color-secondary)';
      case 'Database': return 'var(--color-cyan)';
      case 'Tools': return 'var(--color-tools)';
      default: return 'var(--color-primary)';
    }
  };

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-subtitle">What I am good at</span>
          <h2 className="section-title">My Skills</h2>
        </div>

        <div className="skills-wrapper">
          {/* Tabs */}
          <div className="skills-tabs reveal">
            {categories.map(category => (
              <button
                key={category}
                className={`skills-tab-btn ${activeTab === category ? 'active' : ''}`}
                onClick={() => setActiveTab(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Skills Grid */}
          <div className="skills-grid" ref={gridRef}>
            {filteredSkills.map((skill, index) => {
              const key = `${skill.name}-${index}`;
              const isAnimated = !!animatedBars[key];
              const color = getCategoryColor(skill.category);
              return (
                <div
                  key={skill._id || key}
                  className="skill-card glass-panel reveal"
                  style={{
                    '--skill-color': color,
                    transitionDelay: `${index * 0.05}s`
                  }}
                >
                  <div className="skill-header">
                    <div className="skill-info">
                      <div className="skill-icon">
                        {getSkillIcon(skill.icon)}
                      </div>
                      <span className="skill-name">{skill.name}</span>
                    </div>
                    <span className="skill-percentage-text">{skill.percentage}%</span>
                  </div>
                  <div className="skill-progress-bar-bg">
                    <div
                      className="skill-progress-bar-fill"
                      style={{
                        width: isAnimated ? `${skill.percentage}%` : '0%'
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
