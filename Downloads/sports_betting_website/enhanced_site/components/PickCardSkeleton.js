import React from 'react';

const PickCardSkeleton = () => {
  return (
    <div className="gary-card animate-pulse">
      <div className="p-4 h-full flex flex-col">
        {/* Sport & Game Time */}
        <div className="flex items-center justify-between mb-3">
          <div className="h-4 bg-gray-700 rounded w-16"></div>
          <div className="h-4 bg-gray-700 rounded w-24"></div>
        </div>
        
        {/* Matchup */}
        <div className="h-6 bg-gray-700 rounded w-full mb-3"></div>
        
        {/* Pick */}
        <div className="bg-gary-red/10 border border-gary-red/20 rounded-lg p-3 mb-4">
          <div className="h-6 bg-gray-700 rounded w-3/4 mb-2"></div>
          <div className="flex justify-between mt-1">
            <div className="h-4 bg-gray-700 rounded w-16"></div>
            <div className="h-4 bg-gray-700 rounded w-20"></div>
          </div>
        </div>
        
        {/* Gary's Confidence */}
        <div className="mt-auto">
          <div className="h-4 bg-gray-700 rounded w-full mb-2"></div>
          <div className="h-4 bg-gray-700 rounded w-16 ml-auto"></div>
        </div>
      </div>
    </div>
  );
};

export default PickCardSkeleton;
