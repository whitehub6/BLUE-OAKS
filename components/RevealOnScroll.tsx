import React, { useEffect, useRef, useState } from 'react';

interface RevealOnScrollProps {
  children: React.ReactNode;
  delay?: number;
}

const RevealOnScroll: React.FC<RevealOnScrollProps> = ({ children, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Trigger if even a tiny part is visible (isIntersecting)
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true);
          }, delay);
          // Stop observing once visible to prevent flickering
          if (ref.current) observer.unobserve(ref.current);
        }
      },
      {
        threshold: 0, // Trigger as soon as 1 pixel is visible
        rootMargin: '0px 0px -10% 0px' // Slightly negative margin to trigger just before it's fully in view
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    // Safety fallback: If for some reason it doesn't trigger, show it after a long timeout
    const safetyTimer = setTimeout(() => setIsVisible(true), 4000);

    return () => {
      if (ref.current) observer.unobserve(ref.current);
      clearTimeout(safetyTimer);
    };
  }, [delay]);

  return (
    <div ref={ref} className={`reveal-section ${isVisible ? 'is-visible' : ''}`}>
      {children}
    </div>
  );
};

export default RevealOnScroll;