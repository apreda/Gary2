import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const LoadingSkeletonCard = () => (
  <div className="bg-gray-800 rounded-lg p-4 animate-pulse">
    <div className="h-6 bg-gray-700 rounded w-1/3 mb-4"></div>
    <div className="h-4 bg-gray-700 rounded w-full mb-2"></div>
    <div className="h-4 bg-gray-700 rounded w-5/6 mb-4"></div>
    <div className="h-20 bg-gray-700 rounded w-full mb-4"></div>
    <div className="h-10 bg-gray-700 rounded w-1/2 ml-auto"></div>
  </div>
);

const LiveOddsBoard = () => {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [selectedSport, setSelectedSport] = useState('NBA');
  
  // Simulate fetching odds data
  useEffect(() => {
    const fetchOdds = async () => {
      setLoading(true);
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock data for demonstration
      const mockGames = [
        {
          id: 'game1',
          sport: 'NBA',
          startTime: new Date(Date.now() + 3600000).toLocaleTimeString(),
          homeTeam: 'Lakers',
          awayTeam: 'Celtics',
          markets: {
            spread: {
              homeOdds: { price: -110, line: -3.5, movement: 'down' },
              awayOdds: { price: -110, line: 3.5, movement: 'up' }
            },
            moneyline: {
              homeOdds: { price: -160, movement: 'none' },
              awayOdds: { price: +140, movement: 'none' }
            },
            total: {
              over: { price: -110, line: 224.5, movement: 'up' },
              under: { price: -110, line: 224.5, movement: 'down' }
            }
          }
        },
        {
          id: 'game2',
          sport: 'NBA',
          startTime: new Date(Date.now() + 7200000).toLocaleTimeString(),
          homeTeam: 'Warriors',
          awayTeam: 'Bucks',
          markets: {
            spread: {
              homeOdds: { price: -110, line: -1.5, movement: 'up' },
              awayOdds: { price: -110, line: 1.5, movement: 'down' }
            },
            moneyline: {
              homeOdds: { price: -125, movement: 'up' },
              awayOdds: { price: +105, movement: 'down' }
            },
            total: {
              over: { price: -110, line: 232.5, movement: 'none' },
              under: { price: -110, line: 232.5, movement: 'none' }
            }
          }
        },
        {
          id: 'game3',
          sport: 'MLB',
          startTime: new Date(Date.now() + 5400000).toLocaleTimeString(),
          homeTeam: 'Yankees',
          awayTeam: 'Red Sox',
          markets: {
            spread: {
              homeOdds: { price: -110, line: -1.5, movement: 'none' },
              awayOdds: { price: -110, line: 1.5, movement: 'none' }
            },
            moneyline: {
              homeOdds: { price: -150, movement: 'down' },
              awayOdds: { price: +130, movement: 'up' }
            },
            total: {
              over: { price: -110, line: 8.5, movement: 'down' },
              under: { price: -110, line: 8.5, movement: 'up' }
            }
          }
        }
      ];
      
      setGames(mockGames);
      setLastUpdated(new Date().toLocaleTimeString());
      setLoading(false);
    };
    
    fetchOdds();
    
    // Set up auto-refresh every 30 seconds
    const intervalId = setInterval(fetchOdds, 30000);
    
    return () => clearInterval(intervalId);
  }, []);
  
  // Filter games by selected sport
  const filteredGames = games.filter(game => game.sport === selectedSport);
  
  // Movement indicator component
  const MovementIndicator = ({ direction }) => {
    if (direction === 'up') {
      return <span className="text-green-500 animate-pulse">▲</span>;
    } else if (direction === 'down') {
      return <span className="text-red-500 animate-pulse">▼</span>;
    }
    return null;
  };
  
  return (
    <div className="bg-gray-900 text-white p-4 rounded-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-gary-heading text-gary-gold">LIVE ODDS</h2>
        {lastUpdated && (
          <div className="text-sm text-gray-400">
            Last updated: {lastUpdated}
            <span className="ml-2 inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          </div>
        )}
      </div>
      
      {/* Sport Selection */}
      <div className="flex space-x-2 mb-4 overflow-x-auto pb-2">
        {['NBA', 'MLB', 'NFL', 'NHL', 'UFC'].map(sport => (
          <button
            key={sport}
            className={`px-3 py-1 rounded-md transition-colors ${
              selectedSport === sport 
                ? 'bg-gary-red text-gary-gold' 
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
            onClick={() => setSelectedSport(sport)}
          >
            {sport}
          </button>
        ))}
      </div>
      
      {/* Column Headers */}
      <div className="grid grid-cols-4 gap-2 mb-2 text-sm font-bold text-gary-gold border-b border-gary-gold/30 pb-2">
        <div>Matchup</div>
        <div className="text-center">Spread</div>
        <div className="text-center">Moneyline</div>
        <div className="text-center">Total</div>
      </div>
      
      {/* Loading State */}
      {loading && (
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
            <LoadingSkeletonCard key={`skeleton-${i}`} />
          ))}
        </div>
      )}
      
      {/* Games List */}
      {!loading && (
        <div className="space-y-4">
          {filteredGames.length === 0 ? (
            <div className="bg-gray-800 rounded-lg p-4 text-center">
              <p className="text-gray-400">No {selectedSport} games available right now.</p>
            </div>
          ) : (
            filteredGames.map(game => (
              <motion.div 
                key={game.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-gray-800 rounded-lg p-4"
              >
                <div className="grid grid-cols-4 gap-2">
                  {/* Matchup */}
                  <div>
                    <div className="text-sm text-gray-400">{game.startTime}</div>
                    <div className="font-bold">{game.awayTeam} @ {game.homeTeam}</div>
                  </div>
                  
                  {/* Spread */}
                  <div className="grid grid-cols-2 gap-1 text-center">
                    <div className={`p-1 rounded ${game.markets.spread.awayOdds.movement === 'up' ? 'bg-green-900/20' : game.markets.spread.awayOdds.movement === 'down' ? 'bg-red-900/20' : ''}`}>
                      <div className="flex items-center justify-center">
                        {game.markets.spread.awayOdds.line} 
                        <MovementIndicator direction={game.markets.spread.awayOdds.movement} />
                      </div>
                      <div className="text-sm text-gray-400">{game.markets.spread.awayOdds.price}</div>
                    </div>
                    <div className={`p-1 rounded ${game.markets.spread.homeOdds.movement === 'up' ? 'bg-green-900/20' : game.markets.spread.homeOdds.movement === 'down' ? 'bg-red-900/20' : ''}`}>
                      <div className="flex items-center justify-center">
                        {game.markets.spread.homeOdds.line}
                        <MovementIndicator direction={game.markets.spread.homeOdds.movement} />
                      </div>
                      <div className="text-sm text-gray-400">{game.markets.spread.homeOdds.price}</div>
                    </div>
                  </div>
                  
                  {/* Moneyline */}
                  <div className="grid grid-cols-2 gap-1 text-center">
                    <div className={`p-1 rounded ${game.markets.moneyline.awayOdds.movement === 'up' ? 'bg-green-900/20' : game.markets.moneyline.awayOdds.movement === 'down' ? 'bg-red-900/20' : ''}`}>
                      <div className="flex items-center justify-center">
                        {game.markets.moneyline.awayOdds.price > 0 ? '+' : ''}{game.markets.moneyline.awayOdds.price}
                        <MovementIndicator direction={game.markets.moneyline.awayOdds.movement} />
                      </div>
                    </div>
                    <div className={`p-1 rounded ${game.markets.moneyline.homeOdds.movement === 'up' ? 'bg-green-900/20' : game.markets.moneyline.homeOdds.movement === 'down' ? 'bg-red-900/20' : ''}`}>
                      <div className="flex items-center justify-center">
                        {game.markets.moneyline.homeOdds.price > 0 ? '+' : ''}{game.markets.moneyline.homeOdds.price}
                        <MovementIndicator direction={game.markets.moneyline.homeOdds.movement} />
                      </div>
                    </div>
                  </div>
                  
                  {/* Total */}
                  <div className="grid grid-cols-2 gap-1 text-center">
                    <div className={`p-1 rounded ${game.markets.total.over.movement === 'up' ? 'bg-green-900/20' : game.markets.total.over.movement === 'down' ? 'bg-red-900/20' : ''}`}>
                      <div className="flex items-center justify-center">
                        O {game.markets.total.over.line}
                        <MovementIndicator direction={game.markets.total.over.movement} />
                      </div>
                      <div className="text-sm text-gray-400">{game.markets.total.over.price}</div>
                    </div>
                    <div className={`p-1 rounded ${game.markets.total.under.movement === 'up' ? 'bg-green-900/20' : game.markets.total.under.movement === 'down' ? 'bg-red-900/20' : ''}`}>
                      <div className="flex items-center justify-center">
                        U {game.markets.total.under.line}
                        <MovementIndicator direction={game.markets.total.under.movement} />
                      </div>
                      <div className="text-sm text-gray-400">{game.markets.total.under.price}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default LiveOddsBoard;
