import { useCallback, useEffect, useRef } from 'react';
import Particles from 'react-tsparticles';
import { loadSlim } from 'tsparticles-slim';

const HeroParticles = () => {
  const containerRef = useRef(null);
  const hostRef = useRef(null);

  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  const particlesLoaded = useCallback((container) => {
    containerRef.current = container;
  }, []);

  useEffect(() => {
    const syncPlayback = (shouldPlay) => {
      const c = containerRef.current;
      if (!c) return;
      if (shouldPlay && !document.hidden) {
        c.play();
      } else {
        c.pause();
      }
    };

    const onVisibility = () => syncPlayback(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);

    let observer;
    if (hostRef.current && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => syncPlayback(entry.isIntersecting));
        },
        { threshold: 0.05 }
      );
      observer.observe(hostRef.current);
    }

    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      observer?.disconnect();
    };
  }, []);

  return (
    <div ref={hostRef} className="absolute inset-0 z-0 pointer-events-none">
      <Particles
        id="tsparticles"
        init={particlesInit}
        loaded={particlesLoaded}
        options={{
          background: { color: { value: 'transparent' } },
          fpsLimit: 60,
          pauseOnBlur: true,
          pauseOnOutsideViewport: true,
          interactivity: {
            events: {
              onHover: { enable: true, mode: 'repulse' },
            },
          },
          particles: {
            color: { value: '#3b82f6' },
            links: {
              color: '#3b82f6',
              distance: 150,
              enable: true,
              opacity: 0.2,
              width: 1,
            },
            move: { enable: true, speed: 1 },
            number: { density: { enable: true, area: 900 }, value: 45 },
            opacity: { value: 0.3 },
            shape: { type: 'circle' },
            size: { value: { min: 1, max: 3 } },
          },
          detectRetina: true,
        }}
        className="w-full h-full"
      />
    </div>
  );
};

export default HeroParticles;
