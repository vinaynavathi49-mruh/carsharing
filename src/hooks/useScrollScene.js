import { useState, useEffect, useRef } from 'react';

export function useScrollScene(containerRef) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeAct, setActiveAct] = useState(1);
  const [actProgress, setActProgress] = useState(0);

  useEffect(() => {
    let animationFrameId;

    const handleScroll = () => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const totalScrollableDistance = rect.height - windowHeight;

      if (totalScrollableDistance <= 0) {
        setScrollProgress(0);
        return;
      }

      // Calculate progress based on container's top offset
      const currentScroll = -rect.top;
      const rawProgress = Math.max(0, Math.min(1, currentScroll / totalScrollableDistance));

      setScrollProgress(rawProgress);

      // Map rawProgress (0 to 1) into 5 distinct cinematic acts
      // Act 1: 0.00 - 0.20 (Arrival & Acceleration)
      // Act 2: 0.20 - 0.40 (Cornering & Dynamic Steering)
      // Act 3: 0.40 - 0.65 (The Controlled Power Drift)
      // Act 4: 0.65 - 0.85 (High-Speed Sprint & FOV Expansion)
      // Act 5: 0.85 - 1.00 (Fleet Reveal & Marketplace Landing)

      let act = 1;
      let localProg = 0;

      if (rawProgress < 0.20) {
        act = 1;
        localProg = rawProgress / 0.20;
      } else if (rawProgress < 0.40) {
        act = 2;
        localProg = (rawProgress - 0.20) / 0.20;
      } else if (rawProgress < 0.65) {
        act = 3;
        localProg = (rawProgress - 0.40) / 0.25;
      } else if (rawProgress < 0.85) {
        act = 4;
        localProg = (rawProgress - 0.65) / 0.20;
      } else {
        act = 5;
        localProg = (rawProgress - 0.85) / 0.15;
      }

      setActiveAct(act);
      setActProgress(Math.max(0, Math.min(1, localProg)));
    };

    const onScroll = () => {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = requestAnimationFrame(handleScroll);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, [containerRef]);

  return { scrollProgress, activeAct, actProgress };
}
