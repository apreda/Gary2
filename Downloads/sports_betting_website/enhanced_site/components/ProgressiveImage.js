import React, { useState, useEffect } from 'react';
import Image from 'next/image';

// Progressive image loading component
const ProgressiveImage = ({ src, alt, width, height, className = '' }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [placeholderSrc, setPlaceholderSrc] = useState('');
  
  // Create a tiny placeholder version (could be a real tiny image in production)
  useEffect(() => {
    // In a real implementation, you would have a tiny version of the image
    // For now, we'll simulate it with the same image
    setPlaceholderSrc(src);
  }, [src]);
  
  return (
    <div className={`progressive-img-container ${className}`} style={{ width, height }}>
      {placeholderSrc && (
        <Image 
          src={placeholderSrc}
          alt={`${alt} placeholder`}
          width={width}
          height={height}
          className="progressive-img-placeholder"
          style={{ opacity: isLoaded ? 0 : 1 }}
        />
      )}
      <Image 
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={`progressive-img-full ${isLoaded ? 'loaded' : ''}`}
        onLoad={() => setIsLoaded(true)}
      />
    </div>
  );
};

export default ProgressiveImage;
