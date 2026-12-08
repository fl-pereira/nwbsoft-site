import { useEffect, useRef, useState } from 'react';

export type RevealState = 'visible' | 'pending' | undefined;

export function useRevealOnScroll<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [revealState, setRevealState] = useState<RevealState>(undefined);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      setRevealState('visible');
      return;
    }

    const rect = element.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.95) {
      setRevealState('visible');
      return;
    }

    setRevealState('pending');

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealState('visible');
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -24px 0px',
      },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return { ref, revealState };
}
