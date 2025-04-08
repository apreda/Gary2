import React, { useEffect, useState } from 'react';

// Intersection Observer hook for lazy loading elements when they come into view
const useIntersectionObserver = (options = {}) => {
  const [ref, setRef] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!ref) return;

    const observer = new IntersectionObserver(([entry]) => {
      // Update state when intersection status changes
      setIsVisible(entry.isIntersecting);
      
      // If we only want to detect when element enters viewport once
      if (entry.isIntersecting && options.once) {
        observer.unobserve(ref);
      }
    }, {
      root: options.root || null,
      rootMargin: options.rootMargin || '0px',
      threshold: options.threshold || 0.1,
    });

    observer.observe(ref);

    // Cleanup function
    return () => {
      if (ref) {
        observer.unobserve(ref);
      }
    };
  }, [ref, options.root, options.rootMargin, options.threshold, options.once]);

  return { ref: setRef, isVisible };
};

export default useIntersectionObserver;
