// import React, { useState, useEffect, useRef } from 'react';
// import { Trophy, Code, GraduationCap, Award, Briefcase } from 'lucide-react';
// import { Github } from './BrandIcons';

// const useCountUp = (target, duration = 1800, start = false) => {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     if (!start) return;
//     const numericTarget = parseInt(String(target).replace(/\D/g, '')) || 0;
//     if (numericTarget === 0) { setCount(target); return; }

//     let startTime = null;
//     const step = (timestamp) => {
//       if (!startTime) startTime = timestamp;
//       const progress = Math.min((timestamp - startTime) / duration, 1);
//       const eased = 1 - Math.pow(1 - progress, 3);
//       setCount(Math.floor(eased * numericTarget));
//       if (progress < 1) requestAnimationFrame(step);
//       else setCount(numericTarget);
//     };
//     requestAnimationFrame(step);
//   }, [target, duration, start]);

//   return count;
// };

// const AchievementCard = ({ ach, index, isVisible }) => {
//   const numericValue = parseInt(String(ach.value).replace(/\D/g, '')) || 0;
//   const suffix = String(ach.value).replace(/[0-9]/g, '');
//   const count = useCountUp(numericValue, 1800, isVisible);

//   const getIcon = (iconName) => {
//     switch (iconName?.toLowerCase()) {
//       case 'leetcode': return <Code size={26} />;
//       case 'hackathon': return <Trophy size={26} />;
//       case 'academic': return <GraduationCap size={26} />;
//       case 'github': return <Github size={26} />;
//       case 'experience': case 'briefcase': return <Briefcase size={26} />;
//       default: return <Award size={26} />;
//     }
//   };

//   const displayValue = numericValue > 0
//     ? `${count}${suffix}`
//     : ach.value;

//   return (
//     <div
//       className="achieve-card glass-panel reveal"
//       style={{ transitionDelay: `${index * 0.08}s` }}
//     >
//       <div className="achieve-icon-wrapper">
//         {getIcon(ach.icon)}
//       </div>
//       <div className="achieve-value gradient-text">
//         {displayValue}
//       </div>
//       <h3 className="achieve-card-title">{ach.title}</h3>
//       <p className="achieve-details">{ach.details}</p>
//     </div>
//   );
// };

// const Achievements = ({ achievements }) => {
//   const [isVisible, setIsVisible] = useState(false);
//   const sectionRef = useRef(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
//       { threshold: 0.2 }
//     );
//     const el = sectionRef.current;
//     if (el) observer.observe(el);
//     return () => { if (el) observer.unobserve(el); };
//   }, []);

//   return (
//     <section id="achievements" className="section" ref={sectionRef}>
//       <div className="container">
//         <div className="section-header reveal">
//           <span className="section-subtitle">Milestones & Numbers</span>
//           <h2 className="section-title">Achievements</h2>
//         </div>

//         <div className="achieve-grid">
//           {achievements.map((ach, index) => (
//             <AchievementCard
//               key={ach._id || index}
//               ach={ach}
//               index={index}
//               isVisible={isVisible}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Achievements;

import React from "react";
import {
  Trophy,
  Code2,
  GraduationCap,
  Award,
  Briefcase,
  FolderGit2,
} from "lucide-react";

const achievementsData = [
  {
    icon: <Briefcase size={28} />,
    title: "3 Internships Completed",
    value: "Professional Experience",
    details:
      "Completed internships in MERN Stack Development, Full Stack Development, and Frontend & Data Analytics.",
  },
  {
    icon: <Code2 size={28} />,
    title: "3+ Full Stack Projects",
    value: "MERN Stack",
    details:
      "Built production-ready applications including KimiChat, AI Video Generator, and Recipe Sharing Platform.",
  },
  {
    icon: <GraduationCap size={28} />,
    title: "B.Tech (CSE)",
    value: "2023 - 2027",
    details:
      "Currently pursuing Bachelor of Technology in Computer Science Engineering at Geeta University.",
  },
  {
    icon: <Award size={28} />,
    title: "NPTEL Elite Certificate",
    value: "76%",
    details:
      "Completed Introduction to Internet of Things by IIT Kharagpur through NPTEL with Elite certification.",
  },
  {
    icon: <FolderGit2 size={28} />,
    title: "Git & GitHub",
    value: "Version Control",
    details:
      "Maintain clean repositories using Git, GitHub, branching strategies, and collaborative development.",
  },
  {
    icon: <Trophy size={28} />,
    title: "Hackathon Participant",
    value: "HackForge 2025",
    details:
      "Participated in HackForge Hackathon and collaborated on innovative software solutions under time constraints.",
  },
];

const Achievements = () => {
  return (
    <section id="achievements" className="section">
      <div className="container">

        <div className="section-header reveal">
          <span className="section-subtitle">
            My Highlights
          </span>

          <h2 className="section-title">
            Achievements
          </h2>

          <p className="section-description">
            A snapshot of my academic journey, internships,
            certifications, technical projects, and professional growth.
          </p>
        </div>

        <div className="achieve-grid">
          {achievementsData.map((item, index) => (
            <div
              key={index}
              className="achieve-card glass-panel reveal"
              style={{
                transitionDelay: `${index * 0.1}s`,
              }}
            >
              <div className="achieve-icon-wrapper">
                {item.icon}
              </div>

              <h3 className="achieve-card-title">
                {item.title}
              </h3>

              <h4 className="achieve-value gradient-text">
                {item.value}
              </h4>

              <p className="achieve-details">
                {item.details}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Achievements;