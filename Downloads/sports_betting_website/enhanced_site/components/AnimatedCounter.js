import React, { useEffect, useState } from 'react';

// Component for animated counters (for numbers that count up)
const AnimatedCounter = ({ value, duration = 1000, prefix = '', suffix = '' }) => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let start = 0;
    const end = parseInt(value);
    
    // Make sure we don't exceed the end value
    if (start === end) return;
    
    // Calculate step time based on duration and difference
    const totalSteps = 20;
    const incrementTime = duration / totalSteps;
    
    // Counter animation
    let timer = setInterval(() => {
      start += Math.ceil(end / totalSteps);
      setCount(start);
      
      // If we've reached or exceeded the end value, clear interval and set final value
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      }
    }, incrementTime);
    
    // Cleanup
    return () => {
      clearInterval(timer);
    };
  }, [value, duration]);
  
  return (
    <span>{prefix}{count.toLocaleString()}{suffix}</span>
  );
};

export default AnimatedCounter;
