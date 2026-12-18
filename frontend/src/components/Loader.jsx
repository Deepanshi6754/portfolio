import { useState, useEffect } from 'react';
import { AtelierMonogram } from './BrandIcons';

const Loader = ({ isLoading }) => {
  const [progress, setProgress] = useState(28);

  useEffect(() => {
    if (!isLoading) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 96) {
          clearInterval(interval);
          return 96;
        }
        return Math.min(96, prev + 22);
      });
    }, 60);

    return () => clearInterval(interval);
  }, [isLoading]);

  const displayProgress = isLoading ? progress : 100;

  return (
    <div
      className={`editorial-loader ${!isLoading ? 'is-done' : ''}`}
      aria-hidden={!isLoading}
    >
      <div className="loader-top-row">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.65rem' }}>
          <AtelierMonogram size={24} />
          Atelier // Edition 2026
        </span>
        <span>MERN Stack Engineering</span>
      </div>

      <div className="loader-center">
        <div className="loader-name">DEEPANSHI CHOUHAN</div>
        <div className="loader-sub">Full Stack Developer</div>
      </div>

      <div className="loader-bottom-row">
        <div className="loader-bar-wrap">
          <div className="loader-bar-track">
            <div
              className="loader-bar-fill"
              style={{ width: `${Math.min(displayProgress, 100)}%` }}
            />
          </div>
        </div>
        <div className="loader-percent">
          {String(Math.min(Math.round(displayProgress), 100)).padStart(2, '0')}%
        </div>
      </div>
    </div>
  );
};

export default Loader;
