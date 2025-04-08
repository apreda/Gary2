import React, { useState, useEffect } from 'react';
import useIntersectionObserver from '../hooks/useIntersectionObserver';

// Optimized component for loading content with animations
const OptimizedSection = ({ 
  children, 
  className = '', 
  animation = 'fade-in', 
  delay = 0,
  threshold = 0.1,
  rootMargin = '0px',
  once = true
}) => {
  const [isClient, setIsClient] = useState(false);
  const { ref, isVisible } = useIntersectionObserver({
    threshold,
    rootMargin,
    once
  });
  
  // Handle SSR
  useEffect(() => {
    setIsClient(true);
  }, []);
  
  // Apply animation class only after component is mounted
  const animationClass = isClient && isVisible ? animation : '';
  
  // Apply delay style if specified
  const delayStyle = delay > 0 ? { animationDelay: `${delay}ms` } : {};
  
  return (
    <div 
      ref={ref}
      className={`${className} ${animationClass}`}
      style={delayStyle}
    >
      {children}
    </div>
  );
};

export default OptimizedSection;
