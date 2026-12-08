import { useEffect, useState } from 'react';

/**
 * Tracks which section ID is currently in view for active navbar highlighting.
 */
export function useActiveSection(sectionIds) {
  const [activeSection, setActiveSection] = useState(sectionIds[0] || 'home');

  useEffect(() => {
    const observers = [];
    const visibilityMap = new Map();

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            visibilityMap.set(id, entry.intersectionRatio);
          });

          let bestId = activeSection;
          let bestRatio = -1;
          for (const [secId, ratio] of visibilityMap.entries()) {
            if (ratio > bestRatio) {
              bestRatio = ratio;
              bestId = secId;
            }
          }
          if (bestRatio > 0) {
            setActiveSection(bestId);
          }
        },
        {
          rootMargin: '-20% 0px -45% 0px',
          threshold: [0, 0.15, 0.35, 0.6],
        }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, [sectionIds]);

  return activeSection;
}
