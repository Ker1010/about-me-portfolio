import React, { useEffect, useRef, useState } from 'react';

interface RevealOnScrollProps {
  children: React.ReactNode;
  className?: string;
  delay?: number; // in ms
}

export const RevealOnScroll: React.FC<RevealOnScrollProps> = ({ children, className = "", delay = 0 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Trigger once
          // Remove will-change after animation completes to free GPU memory
          const totalDuration = delay + 1000; // delay + transition duration
          setTimeout(() => setHasAnimated(true), totalDuration);
        }
      },
      {
        threshold: 0,
        rootMargin: "0px 0px -50px 0px"
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [delay]);

  const transitionStyles: React.CSSProperties = {
    transitionDelay: `${delay}ms`,
    transitionDuration: '1000ms',
    transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)', // Apple-like ease
    // Only use will-change during the animation, not before or after
    willChange: (!hasAnimated && isVisible) ? 'transform, opacity' : 'auto',
  };

  return (
    <div
      ref={ref}
      style={transitionStyles}
      className={`transform ${isVisible
          ? 'opacity-100 translate-y-0 scale-100'
          : 'opacity-0 translate-y-16 scale-95'
        } ${className}`}
    >
      {children}
    </div>
  );
};