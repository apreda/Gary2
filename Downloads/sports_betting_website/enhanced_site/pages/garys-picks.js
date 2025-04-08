// Updated Gary's Picks page with real-time data
import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { WalletCard } from '../components/wallet';
import PickCard from '../components/PickCard';
import PickCardSkeleton from '../components/PickCardSkeleton';

export default function GarysPicks() {
  // State for selected sport
  const [selectedSport, setSelectedSport] = useState('NBA');
  
  // State for selected bet type
  const [selectedBetType, setSelectedBetType] = useState('Spread');
  
  // State to track expanded game analysis
  const [expandedGame, setExpandedGame] = useState(null);
  
  // State to track which games have Gary's picks revealed
  const [revealedPicks, setRevealedPicks] = useState({});
  
  // State for daily picks
  const [dailyPicks, setDailyPicks] = useState([]);
  
  // State for loading status
  const [loading, setLoading] = useState(true);
  
  // State for error
  const [error, setError] = useState(null);

  // Fetch daily picks on component mount
  useEffect(() => {
    const fetchDailyPicks = async () => {
      try {
        setLoading(true);
        
        // Fetch picks from the API
        const response = await fetch('/api/daily-picks');
        
        if (!response.ok) {
          throw new Error(`API responded with status: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (!data.success) {
          throw new Error(data.message || 'Failed to fetch picks');
        }
        
        // Format picks for display
        const formattedPicks = data.picks.picks.map((pick, index) => {
          // Extract team names from pick data
          const matchup = pick.homeTeam && pick.awayTeam 
            ? `${pick.awayTeam} @ ${pick.homeTeam}`
            : pick.matchup || 'TBD';
            
          // Calculate stake and potential profit
          const units = parseFloat(pick.units || '1.0');
          const stake = `$${(units * 1000).toLocaleString()}`;
          
          // Calculate potential profit based on odds
          let potentialProfit = 0;
          const odds = pick.odds?.replace(/[+\-]/g, '') || '100';
          
          if (pick.odds?.startsWith('+')) {
            potentialProfit = units * 1000 * (parseInt(odds) / 100);
          } else {
            potentialProfit = units * 1000 * (100 / parseInt(odds));
          }
          
          return {
            id: `pick-${index + 1}`,
            sport: pick.sport || 'NBA',
            matchup,
            pick: pick.pick || `${pick.team || pick.selection} ${pick.line || ''} (${pick.odds || '-110'})`,
            odds: pick.odds || '-110',
            units: pick.units || '1.0',
            stake,
            potentialProfit: `$${Math.round(potentialProfit).toLocaleString()}`,
            expectedProfit: `$${Math.round(potentialProfit * (pick.ev || 0.1)).toLocaleString()}`,
            roi: `${((pick.ev || 0.1) * 100).toFixed(1)}%`,
            confidence: pick.confidence || '65%',
            analysis: pick.garyAnalysis || pick.aiAnalysis?.reasoning || 'Analysis not available',
            gameTime: pick.gameTime || new Date().toLocaleDateString('en-US', { 
              month: 'short', 
              day: 'numeric', 
              hour: '2-digit', 
              minute: '2-digit'
            }),
            garyConfidence: pick.garyConfidence,
            garyTrendCommentary: pick.garyTrendCommentary,
            garySignaturePhrase: pick.garySignaturePhrase
          };
        });
        
        // Only take the first 3 picks (should already be limited by the API)
        const topPicks = formattedPicks.slice(0, 3);
        
        setDailyPicks(topPicks);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching daily picks:', err);
        setError('Failed to load Gary\'s picks. Please try again later.');
        setLoading(false);
        
        // Fallback to mock data for development/testing
        const mockPicks = [
          {
            id: 'pick-1',
            sport: 'NBA',
            matchup: 'Celtics @ Knicks',
            pick: 'Celtics -3 (-110)',
            odds: '-110',
            units: '2.0',
            stake: '$2,000',
            potentialProfit: '$1,818',
            expectedProfit: '$182',
            roi: '9.1%',
            confidence: '68%',
            analysis: 'I\'m all over this one like white on rice. I\'ve been watching the Celtics all season, and let me tell you something... They\'ve been covering spreads like they\'re getting a commission. The Celtics have dominated this matchup, winning 7 of the last 10 meetings. With Tatum averaging 28.5 points against the Knicks this season, I\'m confident in Boston even on the road. If you\'re scared, go bet on tennis.',
            gameTime: 'Apr 8, 7:30PM EDT',
            garyConfidence: 'This is a 3-unit kinda night, kid.',
            garyTrendCommentary: 'The Celtics have been cashing tickets like it\'s their job lately.',
            garySignaturePhrase: 'We don\'t fade winners. We ride \'til the wheels fall off.'
          },
          {
            id: 'pick-2',
            sport: 'NBA',
            matchup: 'Lakers @ Thunder',
            pick: 'OVER 228.5 (-110)',
            odds: '-110',
            units: '1.5',
            stake: '$1,500',
            potentialProfit: '$1,364',
            expectedProfit: '$136',
            roi: '9.1%',
            confidence: '65%',
            analysis: 'This ain\'t my best play, but it\'s solid. When you\'ve been in this game as long as I have, you spot these patterns... Both teams rank in the top 10 offensively, and their last three matchups have averaged 235 points. With both teams fighting for playoff positioning, expect a high-scoring affair. The boys in OKC have been making me money hand over fist.',
            gameTime: 'Apr 8, 10:00PM EDT',
            garyConfidence: 'Not a five-alarm fire, but worth a play.',
            garyTrendCommentary: 'The Lakers have been up and down like a yo-yo.',
            garySignaturePhrase: 'I was betting spreads while you were learning fractions.'
          },
          {
            id: 'pick-3',
            sport: 'MLB',
            matchup: 'Yankees @ Blue Jays',
            pick: 'Yankees ML (-135)',
            odds: '-135',
            units: '2.5',
            stake: '$2,500',
            potentialProfit: '$1,852',
            expectedProfit: '$222',
            roi: '8.9%',
            confidence: '70%',
            analysis: 'I\'d bet my last cigar on this one. The Vegas boys messed up with this line. They\'re practically giving away money... The Yankees have their ace on the mound against a Blue Jays lineup that has struggled against left-handed pitching this season. New York has won 8 of their last 10 games in Toronto. The Yankees are hotter than a skillet in July right now.',
            gameTime: 'Apr 8, 7:07PM EDT',
            garyConfidence: 'I\'ve got this one circled in red marker for a reason.',
            garyTrendCommentary: 'The Yankees have been covering spreads like they\'re getting a commission.',
            garySignaturePhrase: 'You wanna talk analytics? I\'ve got a gut and a cigar, that\'s all I need.'
          }
        ];
        
        setDailyPicks(mockPicks);
        setLoading(false);
      }
    };
    
    fetchDailyPicks();
  }, []);

  // Filter picks by selected sport
  const filteredPicks = dailyPicks.filter(pick => 
    selectedSport === 'All' || pick.sport === selectedSport
  );

  // Handle sport selection
  const handleSportSelect = (sport) => {
    setSelectedSport(sport);
  };
  
  // Handle bet type selection
  const handleBetTypeSelect = (betType) => {
    setSelectedBetType(betType);
  };
  
  // Toggle game expansion
  const toggleGameExpansion = (gameId) => {
    setExpandedGame(expandedGame === gameId ? null : gameId);
  };
  
  // Reveal Gary's pick
  const revealPick = (gameId) => {
    setRevealedPicks({
      ...revealedPicks,
      [gameId]: true
    });
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Head>
        <title>Gary's Picks - Gary A.I</title>
      </Head>
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Gary's Picks</h1>
            <p className="text-gray-400">Expert picks with detailed analysis for today's games</p>
          </div>
          
          <div className="mt-4 md:mt-0">
            <WalletCard compact={true} />
          </div>
        </div>
        
        {/* Sport Selection */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            {['NBA', 'CBB', 'MLB', 'NHL', 'UCL', 'NASCAR', 'MMA'].map(sport => (
              <button
                key={sport}
                className={`px-4 py-2 rounded-md transition-colors ${
                  selectedSport === sport 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
                onClick={() => handleSportSelect(sport)}
              >
                {sport}
              </button>
            ))}
          </div>
        </div>
        
        {/* Bet Type Selection */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            {['Spread', 'MoneyLine', 'Over/Under', 'Player Prop', 'Game Prop'].map(betType => (
              <button
                key={betType}
                className={`px-4 py-2 rounded-md transition-colors ${
                  selectedBetType === betType 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
                onClick={() => handleBetTypeSelect(betType)}
              >
                {betType}
              </button>
            ))}
          </div>
        </div>
        
        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        )}
        
        {/* Error State */}
        {error && (
          <div className="bg-red-900/50 border border-red-700 rounded-lg p-4 mb-8">
            <p className="text-red-300">{error}</p>
          </div>
        )}
        
        {/* Daily Picks */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <PickCardSkeleton key={`skeleton-${i}`} />
            ))}
          </div>
        )}
        
        {!loading && !error && (
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {filteredPicks.length === 0 ? (
              <div className="col-span-3 bg-gray-800 rounded-lg p-8 text-center">
                <p className="text-gray-400">No picks available for {selectedSport} today.</p>
              </div>
            ) : (
              filteredPicks.map(pick => (
                <motion.div 
                  key={pick.id}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="h-[400px]"
                >
                  <PickCard pick={pick} />
                </motion.div>
              ))
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}
