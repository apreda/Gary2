import React, { useState } from 'react';
import GaryAvatar from './GaryAvatar';

const LeaderboardComponent = () => {
  // In a real implementation, this would come from a database or API
  const [leaderboardData, setLeaderboardData] = useState({
    topRiders: [
      { id: 1, username: "VegasVeteran", avatar: "👨‍🦳", points: 1250, winRate: 68, streak: 7, badges: ["🔥", "🏆", "🎯"] },
      { id: 2, username: "BettingBaron", avatar: "👨‍💼", points: 1120, winRate: 65, streak: 4, badges: ["🔥", "💰"] },
      { id: 3, username: "LuckyLouise", avatar: "👩‍🦰", points: 980, winRate: 62, streak: 3, badges: ["🏆"] },
      { id: 4, username: "ParlaySam", avatar: "🧔", points: 920, winRate: 59, streak: 0, badges: ["💰", "🎯"] },
      { id: 5, username: "UnderdogQueen", avatar: "👸", points: 890, winRate: 58, streak: 2, badges: [] },
    ],
    topFaders: [
      { id: 1, username: "FadeKing", avatar: "👑", points: 1180, winRate: 66, streak: 5, badges: ["🔥", "🏆"] },
      { id: 2, username: "ContrarianCarl", avatar: "🧠", points: 1050, winRate: 63, streak: 0, badges: ["💰"] },
      { id: 3, username: "FadeGary", avatar: "🐻", points: 940, winRate: 60, streak: 3, badges: ["🔥"] },
      { id: 4, username: "OppositeAnnie", avatar: "👩‍🦱", points: 880, winRate: 57, streak: 2, badges: ["🎯"] },
      { id: 5, username: "ReverseBettor", avatar: "🔄", points: 850, winRate: 56, streak: 0, badges: [] },
    ],
    userRank: {
      username: "YourUsername",
      avatar: "😎",
      points: 720,
      rank: 17,
      winRate: 54,
      streak: 2,
      badges: ["🎯"],
      nextReward: { points: 800, reward: "🏆 Gold Trophy Badge" }
    },
    garyQuotes: [
      "Ride or fade, just don't sit on the sidelines.",
      "The leaderboard doesn't lie, kid.",
      "You think you can fade me? Bring it on.",
      "My riders are eating steak tonight.",
      "Even my faders make money. That's the Gary guarantee."
    ]
  });

  const [activeTab, setActiveTab] = useState('riders');
  
  // Get a random Gary quote
  const randomQuote = leaderboardData.garyQuotes[Math.floor(Math.random() * leaderboardData.garyQuotes.length)];

  // Badge explanations
  const badgeExplanations = {
    "🔥": "Hot Streak: 5+ consecutive correct picks",
    "🏆": "Top 10 Finisher: Previous week's leaderboard",
    "💰": "Big Bankroll: 1000+ points accumulated",
    "🎯": "Sharpshooter: 65%+ win rate all-time"
  };

  return (
    <div className="gary-card overflow-hidden shadow-xl">
      {/* Header */}
      <div className="gary-card-header p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <GaryAvatar size="md" withCigar={true} className="mr-4" />
            <div>
              <h2 className="text-2xl font-gary-heading text-gary-gold">GARY'S LEADERBOARD</h2>
              <p className="text-sm text-gary-gold/80 font-gary-quote italic">"{randomQuote}"</p>
            </div>
          </div>
        </div>
        
        {/* User's Rank */}
        <div className="bg-gray-800/50 rounded-xl p-4 mb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-gary-gold/20 flex items-center justify-center text-xl mr-3">
                {leaderboardData.userRank.avatar}
              </div>
              <div>
                <div className="flex items-center">
                  <span className="font-medium text-white">{leaderboardData.userRank.username}</span>
                  <span className="ml-2 text-xs bg-gary-gold/20 text-gary-gold px-2 py-0.5 rounded-full">
                    Rank #{leaderboardData.userRank.rank}
                  </span>
                </div>
                <div className="text-sm text-gray-400">
                  {leaderboardData.userRank.points} points • {leaderboardData.userRank.winRate}% win rate
                  {leaderboardData.userRank.streak > 0 && ` • ${leaderboardData.userRank.streak} streak`}
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gary-gold/80">Next Reward</div>
              <div className="text-xs text-gray-400">{leaderboardData.userRank.nextReward.points - leaderboardData.userRank.points} points away from</div>
              <div className="text-sm text-gary-gold">{leaderboardData.userRank.nextReward.reward}</div>
            </div>
          </div>
          <div className="mt-3">
            <div className="text-xs text-gray-400 mb-1">Progress to next reward</div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div 
                className="h-2 rounded-full bg-gary-gold"
                style={{ width: `${(leaderboardData.userRank.points / leaderboardData.userRank.nextReward.points) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Tabs */}
      <div className="flex border-b border-gary-gold/20">
        <button 
          className={`flex-1 py-3 font-gary-heading text-lg ${activeTab === 'riders' ? 'text-gary-gold border-b-2 border-gary-gold' : 'text-gray-400 hover:text-gary-gold/80'}`}
          onClick={() => setActiveTab('riders')}
        >
          GARY'S RIDERS
        </button>
        <button 
          className={`flex-1 py-3 font-gary-heading text-lg ${activeTab === 'faders' ? 'text-gary-gold border-b-2 border-gary-gold' : 'text-gray-400 hover:text-gary-gold/80'}`}
          onClick={() => setActiveTab('faders')}
        >
          GARY'S FADERS
        </button>
      </div>
      
      {/* Leaderboard Table */}
      <div className="p-4">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="text-gary-gold/80 text-sm border-b border-gary-gold/10">
                <th className="text-left pb-3 font-gary-heading">RANK</th>
                <th className="text-left pb-3 font-gary-heading">USER</th>
                <th className="text-right pb-3 font-gary-heading">POINTS</th>
                <th className="text-right pb-3 font-gary-heading">WIN RATE</th>
                <th className="text-right pb-3 font-gary-heading">STREAK</th>
                <th className="text-right pb-3 font-gary-heading">BADGES</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gary-gold/10">
              {(activeTab === 'riders' ? leaderboardData.topRiders : leaderboardData.topFaders).map((user, index) => (
                <tr key={user.id} className="text-gray-300 hover:bg-gray-800/30 transition-colors">
                  <td className="py-3">
                    <div className="flex items-center">
                      {index === 0 && <span className="text-xl mr-1">🥇</span>}
                      {index === 1 && <span className="text-xl mr-1">🥈</span>}
                      {index === 2 && <span className="text-xl mr-1">🥉</span>}
                      {index > 2 && <span className="font-bold ml-2">{index + 1}</span>}
                    </div>
                  </td>
                  <td className="py-3">
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-full bg-gary-gold/20 flex items-center justify-center text-lg mr-2">
                        {user.avatar}
                      </div>
                      <span>{user.username}</span>
                    </div>
                  </td>
                  <td className="text-right py-3 font-bold text-gary-gold">{user.points}</td>
                  <td className="text-right py-3">{user.winRate}%</td>
                  <td className="text-right py-3">
                    {user.streak > 0 ? (
                      <span className="text-gary-gold">{user.streak}🔥</span>
                    ) : (
                      <span>-</span>
                    )}
                  </td>
                  <td className="text-right py-3">
                    <div className="flex justify-end space-x-1">
                      {user.badges.map((badge, i) => (
                        <span key={i} className="text-lg" title={badgeExplanations[badge]}>{badge}</span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="mt-4 text-center">
          <button className="gary-button text-sm">
            View Full Leaderboard →
          </button>
        </div>
      </div>
      
      {/* Badge Explanations */}
      <div className="p-4 bg-gray-800/30 border-t border-gary-gold/20">
        <h3 className="text-lg font-gary-heading text-gary-gold mb-2">BADGE GUIDE</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {Object.entries(badgeExplanations).map(([badge, explanation], index) => (
            <div key={index} className="flex items-center bg-gray-800/50 p-2 rounded-lg">
              <span className="text-2xl mr-2">{badge}</span>
              <span className="text-xs text-gray-300">{explanation}</span>
            </div>
          ))}
        </div>
      </div>
      
      {/* How to Earn Points */}
      <div className="p-4 border-t border-gary-gold/20">
        <h3 className="text-lg font-gary-heading text-gary-gold mb-2">HOW TO EARN POINTS</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="bg-gray-800/50 p-3 rounded-lg">
            <div className="font-bold text-gary-gold mb-1">Ride with Gary</div>
            <ul className="text-sm text-gray-300 space-y-1">
              <li>• +100 points for each correct pick</li>
              <li>• +50 bonus points for riding all 3 picks</li>
              <li>• +200 bonus points for 3/3 correct picks</li>
              <li>• Streak multipliers for consecutive days</li>
            </ul>
          </div>
          <div className="bg-gray-800/50 p-3 rounded-lg">
            <div className="font-bold text-gary-red mb-1">Fade Gary</div>
            <ul className="text-sm text-gray-300 space-y-1">
              <li>• +100 points for each correct fade</li>
              <li>• +50 bonus points for fading all 3 picks</li>
              <li>• +200 bonus points for 3/3 correct fades</li>
              <li>• Streak multipliers for consecutive days</li>
            </ul>
          </div>
        </div>
        <div className="text-center mt-4">
          <p className="text-sm text-gary-gold/80 font-gary-quote italic">"You think you can beat me? Put your money where your mouth is."</p>
        </div>
      </div>
      
      {/* Gary's Cigar Divider */}
      <div className="gary-cigar-divider mx-auto w-full max-w-screen-xl px-4 mt-2"></div>
    </div>
  );
};

export default LeaderboardComponent;
