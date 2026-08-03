import React, { useState, useEffect } from 'react';

const Loader = ({ isLoading }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isLoading) {
      setProgress(100);
      return;
    }
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) {
          clearInterval(interval);
          return 90;
        }
        return prev + Math.random() * 18;
      });
    }, 120);
    return () => clearInterval(interval);
  }, [isLoading]);

  return (
    <div
      className="loader-container"
      style={{
        opacity: isLoading ? 1 : 0,
        visibility: isLoading ? 'visible' : 'hidden'
      }}
    >
      <div className="loader-logo gradient-text">&lt;Deepanshi /&gt;</div>
      <p className="loader-tagline">MERN Stack Developer · Full Stack Engineer</p>
      <div className="loader-progress-track">
        <div
          className="loader-progress-fill"
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>
      <div className="loader-spinner"></div>
    </div>
  );
};

export default Loader;
