import React from 'react';

const GaryAvatar = ({ size = 'md', withQuote = false, withCigar = true, className = '' }) => {
  // Size classes
  const sizeClasses = {
    sm: 'w-10 h-10',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
    xl: 'w-32 h-32'
  };
  
  // Random Gary quotes
  const quotes = [
    "If you're scared, go bet on tennis.",
    "I've got this one circled in red marker.",
    "This is a 3-unit kinda night, kid.",
    "We don't fade winners. We ride 'til the wheels fall off.",
    "You wanna talk analytics? I've got a gut and a cigar, that's all I need.",
    "Let me tell you something about road dogs on Monday nights…",
    "Fade me if you want, but don't cry when I hit a heater.",
    "I was betting spreads while you were learning fractions."
  ];
  
  // Get random quote
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
  
  return (
    <div className={`relative ${className}`}>
      {/* Gary's Avatar Container */}
      <div className={`${sizeClasses[size]} bg-gradient-to-br from-amber-700 to-amber-900 rounded-full relative overflow-hidden border-2 border-yellow-600 shadow-lg flex items-center justify-center`}>
        {/* Gary's Bear Face */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            {/* Bear Face */}
            <circle cx="50" cy="50" r="45" fill="#8B4513" />
            <circle cx="35" cy="40" r="8" fill="#5D3213" />
            <circle cx="65" cy="40" r="8" fill="#5D3213" />
            <circle cx="35" cy="40" r="3" fill="#000" />
            <circle cx="65" cy="40" r="3" fill="#000" />
            <ellipse cx="50" cy="60" rx="15" ry="10" fill="#5D3213" />
            <ellipse cx="50" cy="58" rx="10" ry="6" fill="#8B4513" />
            
            {/* Aviator Glasses */}
            <path d="M25 40 L35 35 L65 35 L75 40" stroke="#FFD700" strokeWidth="2" fill="none" />
            <ellipse cx="35" cy="40" rx="10" ry="8" fill="rgba(0,0,0,0.2)" stroke="#FFD700" strokeWidth="2" />
            <ellipse cx="65" cy="40" rx="10" ry="8" fill="rgba(0,0,0,0.2)" stroke="#FFD700" strokeWidth="2" />
          </svg>
        </div>
        
        {/* Cigar */}
        {withCigar && (
          <div className="absolute bottom-1 right-1 transform rotate-45">
            <div className="w-8 h-2 bg-gradient-to-r from-amber-800 to-amber-600 rounded-full relative">
              {/* Cigar Smoke */}
              <div className="absolute -top-3 -left-1 opacity-70">
                <div className="w-2 h-2 bg-gray-200 rounded-full animate-smoke-1"></div>
                <div className="w-2 h-2 bg-gray-200 rounded-full ml-1 animate-smoke-2"></div>
                <div className="w-2 h-2 bg-gray-200 rounded-full ml-2 animate-smoke-3"></div>
              </div>
              {/* Cigar Ash */}
              <div className="absolute right-0 top-0 w-2 h-2 bg-gray-300 rounded-full"></div>
            </div>
          </div>
        )}
      </div>
      
      {/* Quote Bubble */}
      {withQuote && (
        <div className="absolute -top-16 right-0 bg-white text-gray-800 p-2 rounded-lg shadow-md text-sm max-w-[200px] animate-fade-in">
          <div className="font-bold italic">"{randomQuote}"</div>
          <div className="absolute bottom-[-8px] right-4 w-0 h-0 border-l-[8px] border-l-transparent border-t-[8px] border-t-white border-r-[8px] border-r-transparent"></div>
        </div>
      )}
    </div>
  );
};

export default GaryAvatar;
