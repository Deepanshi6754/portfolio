import { useState, useMemo } from 'react';
import {
  Code2,
  Server,
  Database,
  Terminal,
  Wrench,
  BarChart3,
  Layers,
  ShieldCheck,
  GitBranch,
  Cpu,
  Braces,
  Workflow,
  LayoutGrid,
  Send,
  Table,
  FileCode2,
} from 'lucide-react';

const ARCHITECTURE_FLOW = [
  { layer: 'Client UI', tech: 'React + Redux', group: 'Frontend' },
  { layer: 'API Layer', tech: 'Express.js + JWT', group: 'Backend' },
  { layer: 'Runtime', tech: 'Node.js', group: 'Backend' },
  { layer: 'Persistence', tech: 'MongoDB / MySQL', group: 'Database' },
];

const STACK_GROUPS = [
  {
    id: 'Frontend',
    index: '01',
    title: 'Frontend',
    subtitle: 'Responsive interfaces, component architecture, and state management.',
    icon: <Code2 size={18} />,
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'Redux', 'Bootstrap'],
  },
  {
    id: 'Backend',
    index: '02',
    title: 'Backend',
    subtitle: 'RESTful API design, Express middleware, and token authentication.',
    icon: <Server size={18} />,
    items: ['Node.js', 'Express.js', 'REST APIs', 'JWT'],
  },
  {
    id: 'Database',
    index: '03',
    title: 'Database',
    subtitle: 'Document modeling and relational querying.',
    icon: <Database size={18} />,
    items: ['MongoDB', 'MySQL', 'SQL'],
  },
  {
    id: 'Programming',
    index: '04',
    title: 'Programming',
    subtitle: 'Core languages for full-stack logic and problem solving.',
    icon: <Cpu size={18} />,
    items: ['C++', 'JavaScript'],
  },
  {
    id: 'Tools',
    index: '05',
    title: 'Tools',
    subtitle: 'Version control, API testing, and development environment.',
    icon: <Wrench size={18} />,
    items: ['Git', 'GitHub', 'Postman', 'VS Code'],
  },
  {
    id: 'Additional',
    index: '06',
    title: 'Additional',
    subtitle: 'Dashboard reporting and foundational data analysis.',
    icon: <BarChart3 size={18} />,
    items: ['Basic Power BI', 'Excel', 'Data Analytics'],
  },
];

const normalizeSkillName = (name) => {
  const n = name.trim().toLowerCase();
  if (n === 'html5') return 'html';
  if (n === 'css3') return 'css';
  if (n === 'react.js') return 'react';
  if (n === 'jwt authentication') return 'jwt';
  return n;
};

const getItemIcon = (name) => {
  const lower = name.toLowerCase();
  if (lower === 'html' || lower === 'html5' || lower === 'css' || lower === 'css3') {
    return <FileCode2 size={15} />;
  }
  if (lower.includes('javascript')) return <Braces size={15} />;
  if (lower.includes('react')) return <Layers size={15} />;
  if (lower.includes('redux')) return <Workflow size={15} />;
  if (lower.includes('bootstrap')) return <LayoutGrid size={15} />;
  if (lower.includes('jwt') || lower.includes('auth')) return <ShieldCheck size={15} />;
  if (lower.includes('node') || lower.includes('express') || lower.includes('api')) {
    return <Server size={15} />;
  }
  if (lower.includes('mongo') || lower.includes('sql')) return <Database size={15} />;
  if (lower.includes('c++')) return <Cpu size={15} />;
  if (lower.includes('git')) return <GitBranch size={15} />;
  if (lower.includes('postman')) return <Send size={15} />;
  if (lower.includes('excel')) return <Table size={15} />;
  if (lower.includes('power bi') || lower.includes('analytics')) return <BarChart3 size={15} />;
  return <Terminal size={15} />;
};

const Skills = ({ skills = [] }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const mergedGroups = useMemo(() => {
    const groups = STACK_GROUPS.map((group) => ({
      ...group,
      items: [...group.items],
    }));

    if (Array.isArray(skills) && skills.length > 0) {
      skills.forEach((apiSkill) => {
        if (!apiSkill?.name || !apiSkill?.category) return;
        const targetGroup = groups.find(
          (g) => g.id.toLowerCase() === apiSkill.category.toLowerCase()
        );
        if (targetGroup) {
          const incomingNormalized = normalizeSkillName(apiSkill.name);
          const exists = targetGroup.items.some(
            (item) => normalizeSkillName(item) === incomingNormalized
          );
          if (!exists) targetGroup.items.push(apiSkill.name);
        }
      });
    }

    return groups;
  }, [skills]);

  const visibleGroups =
    selectedCategory === 'All'
      ? mergedGroups
      : mergedGroups.filter((g) => g.id === selectedCategory);

  const totalCount = mergedGroups.reduce((sum, g) => sum + g.items.length, 0);

  return (
    <section id="skills" className="section-block">
      <div className="container">
        <div className="section-kicker-row reveal-item">
          <span className="section-kicker">
            <span className="section-kicker-num">02 //</span> Technical Skills
          </span>
          <span className="section-kicker">Interactive Architecture Index</span>
        </div>

        <div className="stack-header-grid reveal-item" style={{ marginBottom: '2rem' }}>
          <h2 className="section-heading-xl">
            Technologies I build <span className="serif-italic">with</span>
          </h2>
        </div>

        <div className="atelier-stack-shell reveal-item">
          {/* Left Pane: Interactive Domain Index + MERN Request Flow */}
          <div>
            <div className="atelier-index-rail" role="tablist" aria-label="Filter skills by domain">
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'All'}
                className={`atelier-index-btn ${selectedCategory === 'All' ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory('All')}
              >
                <span className="atelier-index-left">
                  <span className="atelier-index-num">00</span>
                  <span>All Domains</span>
                </span>
                <span className="atelier-index-count">{totalCount}</span>
              </button>

              {mergedGroups.map((group) => {
                const isSelected = selectedCategory === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`atelier-index-btn ${isSelected ? 'is-active' : ''}`}
                    onClick={() => setSelectedCategory(isSelected ? 'All' : group.id)}
                  >
                    <span className="atelier-index-left">
                      <span className="atelier-index-num">{group.index}</span>
                      <span>{group.title}</span>
                    </span>
                    <span className="atelier-index-count">{group.items.length}</span>
                  </button>
                );
              })}
            </div>

            <div className="atelier-flow-card" aria-label="MERN Stack Architecture Flow">
              <div className="atelier-flow-title">MERN Architecture Flow</div>
              <div className="atelier-flow-chain">
                {ARCHITECTURE_FLOW.map((step) => {
                  const isHighlighted =
                    selectedCategory === 'All' || selectedCategory === step.group;
                  return (
                    <button
                      key={step.layer}
                      type="button"
                      className={`atelier-flow-step ${isHighlighted ? 'is-highlighted' : ''}`}
                      onClick={() =>
                        setSelectedCategory((prev) => (prev === step.group ? 'All' : step.group))
                      }
                    >
                      <strong>{step.tech}</strong>
                      <span>{step.layer}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Pane: Structured Technical Ledger */}
          <div className="stack-ledger">
            {visibleGroups.map((group) => (
              <div key={`${selectedCategory}-${group.id}`} className="stack-group-row">
                <div className="stack-group-idx">[ {group.index} ]</div>

                <div className="stack-group-meta">
                  <h3>
                    <span style={{ color: 'var(--accent)', display: 'inline-flex' }} aria-hidden="true">
                      {group.icon}
                    </span>
                    {group.title}
                  </h3>
                  <p>{group.subtitle}</p>
                </div>

                <div className="stack-items-wrap">
                  {group.items.map((item) => (
                    <span key={`${group.id}-${item}`} className="stack-token">
                      <span className="stack-token-icon" aria-hidden="true">
                        {getItemIcon(item)}
                      </span>
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
