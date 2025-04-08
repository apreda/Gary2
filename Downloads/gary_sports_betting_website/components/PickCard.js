import React, { useState } from 'react';
import { motion } from 'framer-motion';

const PickCard = ({ pick }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  
  // Risk level indicator
  const getRiskIcon = (units) => {
    const unitNum = parseFloat(units);
    if (unitNum >= 2.5) return '🔥🔥🔥'; // High risk
    if (unitNum >= 1.5) return '🔥🔥';   // Medium risk
    return '🔥';                         // Low risk
  };
  
  // Card flip animation variants
  const cardVariants = {
    front: {
      rotateY: 0,
      transition: { duration: 0.5 }
    },
    back: {
      rotateY: 180,
      transition: { duration: 0.5 }
    }
  };
  
  return (
    <motion.div 
      className="gary-card relative w-full h-full cursor-pointer perspective-1000"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div 
        className="relative w-full h-full preserve-3d"
        animate={isFlipped ? 'back' : 'front'}
        variants={cardVariants}
      >
        {/* Front of Card */}
        <motion.div 
          className="absolute w-full h-full backface-hidden"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="p-4 h-full flex flex-col">
            {/* Sport & Game Time */}
            <div className="flex items-center justify-between mb-3">
              <span className="text-gary-gold font-bold">{pick.sport}</span>
              <span className="text-gray-400 text-sm">{pick.gameTime}</span>
            </div>
            
            {/* Matchup */}
            <div className="text-white text-lg font-bold mb-3">{pick.matchup}</div>
            
            {/* Pick */}
            <div className="bg-gary-red/20 border border-gary-red rounded-lg p-3 mb-4">
              <div className="text-gary-gold text-xl font-gary-heading">{pick.pick}</div>
              <div className="flex justify-between mt-1">
                <span className="text-gray-400 text-sm">Odds: {pick.odds}</span>
                <span className="text-gary-gold text-sm font-bold">{getRiskIcon(pick.units)} {pick.units} Units</span>
              </div>
            </div>
            
            {/* Gary's Confidence */}
            {pick.garyConfidence && (
              <div className="mt-auto">
                <p className="text-gary-gold italic font-gary-quote text-sm">"{pick.garyConfidence}"</p>
                <p className="text-right text-gary-gold text-sm font-bold mt-1">- Gary</p>
              </div>
            )}
            
            {/* Flip Hint */}
            <div className="absolute bottom-2 right-2 text-gray-500 text-xs flex items-center">
              <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
              </svg>
              Tap for analysis
            </div>
          </div>
        </motion.div>
        
        {/* Back of Card */}
        <motion.div 
          className="absolute w-full h-full backface-hidden bg-gray-800 rounded-lg"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <div className="p-4 h-full flex flex-col">
            <h3 className="text-gary-gold font-gary-heading text-lg mb-3">GARY'S ANALYSIS</h3>
            
            <div className="text-white mb-4">{pick.analysis}</div>
            
            {/* Stats */}
            <div className="mt-auto">
              <h4 className="text-gary-gold font-gary-heading text-sm mb-2">BETTING STATS</h4>
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-gray-700/50 p-2 rounded">
                  <div className="text-xs text-gray-400">Expected ROI</div>
                  <div className="text-gary-gold font-bold">{pick.roi}</div>
                </div>
                <div className="bg-gray-700/50 p-2 rounded">
                  <div className="text-xs text-gray-400">Confidence</div>
                  <div className="text-gary-gold font-bold">{pick.confidence}</div>
                </div>
                <div className="bg-gray-700/50 p-2 rounded">
                  <div className="text-xs text-gray-400">Potential Profit</div>
                  <div className="text-gary-gold font-bold">{pick.potentialProfit}</div>
                </div>
                <div className="bg-gray-700/50 p-2 rounded">
                  <div className="text-xs text-gray-400">Stake</div>
                  <div className="text-gary-gold font-bold">{pick.stake}</div>
                </div>
              </div>
            </div>
            
            {/* Flip Hint */}
            <div className="absolute bottom-2 right-2 text-gray-500 text-xs flex items-center">
              <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
              </svg>
              Tap to flip back
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default PickCard;
