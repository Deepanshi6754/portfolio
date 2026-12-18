import { useEffect, useRef, useState } from 'react';

const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [hoverState, setHoverState] = useState({ hovering: false, label: '' });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReducedMotion) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = null;
    let lastHovering = false;
    let lastLabel = '';

    const animateRing = () => {
      const dx = mouseX - ringX;
      const dy = mouseY - ringY;
      ringX += dx * 0.2;
      ringY += dy * 0.2;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }

      if (Math.abs(dx) > 0.25 || Math.abs(dy) > 0.25) {
        rafId = requestAnimationFrame(animateRing);
      } else {
        ringX = mouseX;
        ringY = mouseY;
        if (ringRef.current) {
          ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
        }
        rafId = null;
      }
    };

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      if (ringX < 0 && ringY < 0) {
        ringX = mouseX;
        ringY = mouseY;
      }

      if (!rafId) {
        rafId = requestAnimationFrame(animateRing);
      }

      const target = e.target.closest('a, button, [data-cursor]');
      const nextHovering = Boolean(target);
      const nextLabel = target ? target.getAttribute('data-cursor') || '' : '';

      if (nextHovering !== lastHovering || nextLabel !== lastLabel) {
        lastHovering = nextHovering;
        lastLabel = nextLabel;
        setHoverState({ hovering: nextHovering, label: nextLabel });
      }
    };

    const onMouseLeave = () => {
      mouseX = -100;
      mouseY = -100;
      if (dotRef.current) {
        dotRef.current.style.transform = 'translate3d(-100px, -100px, 0)';
      }
      if (ringRef.current) {
        ringRef.current.style.transform = 'translate3d(-100px, -100px, 0)';
      }
      if (lastHovering || lastLabel) {
        lastHovering = false;
        lastLabel = '';
        setHoverState({ hovering: false, label: '' });
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className={`custom-cursor-dot ${hoverState.label ? 'has-label' : ''}`}
        aria-hidden="true"
      />
      <div
        ref={ringRef}
        className={`custom-cursor-ring ${hoverState.hovering ? 'is-hovering' : ''} ${hoverState.label ? 'has-label' : ''}`}
        aria-hidden="true"
      >
        {hoverState.label}
      </div>
    </>
  );
};

export default CustomCursor;
