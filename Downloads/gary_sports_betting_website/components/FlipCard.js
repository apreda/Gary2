import React, { useState, useEffect } from 'react';

// Card flip animation component
const FlipCard = ({ frontContent, backContent, isFlipped: externalIsFlipped, height = 'auto' }) => {
  const [isFlipped, setIsFlipped] = useState(externalIsFlipped || false);
  
  // Allow external control of flip state
  useEffect(() => {
    if (externalIsFlipped !== undefined) {
      setIsFlipped(externalIsFlipped);
    }
  }, [externalIsFlipped]);

  const handleFlip = () => {
    if (externalIsFlipped === undefined) {
      setIsFlipped(!isFlipped);
    }
  };

  return (
    <div 
      className="flip-card-container" 
      style={{ height }}
      onClick={handleFlip}
    >
      <div className={`flip-card ${isFlipped ? 'flipped' : ''}`}>
        <div className="flip-card-front">
          {frontContent}
        </div>
        <div className="flip-card-back">
          {backContent}
        </div>
      </div>
    </div>
  );
};

export default FlipCard;
