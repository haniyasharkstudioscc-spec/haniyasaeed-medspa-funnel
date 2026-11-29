import { useEffect, useRef, useState } from 'react';

/**
 * useScrollReveal Hook
 * Observes an element and triggers reveal when it enters the viewport.
 * Automatically respects user's prefers-reduced-motion setting.
 * Supports passing a number (threshold) or options object safely.
 */
export function useScrollReveal(options) {
  const ref = useRef(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    // If user prefers reduced motion or SSR, reveal immediately
    if (
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setIsRevealed(true);
      return;
    }

    const currentRef = ref.current;
    if (!currentRef) return;

    // Normalize options: support number (e.g. 0.12) or object or undefined
    let observerOptions = { threshold: 0.15, rootMargin: '0px 0px -40px 0px' };
    if (typeof options === 'number') {
      observerOptions = { threshold: options, rootMargin: '0px 0px -40px 0px' };
    } else if (options && typeof options === 'object') {
      observerOptions = { ...observerOptions, ...options };
    }

    let observer;
    try {
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
          if (observer && entry.target) {
            observer.unobserve(entry.target);
          }
        }
      }, observerOptions);

      observer.observe(currentRef);
    } catch (err) {
      // Graceful fallback if observer fails
      setIsRevealed(true);
    }

    return () => {
      if (observer && currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []); // Run once on mount

  return [ref, isRevealed];
}
