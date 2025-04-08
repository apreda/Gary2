import React from 'react';

const BillFoldStats = () => {
  // In a real implementation, this would come from a database or API
  const billFoldStats = {
    startingBalance: 10000,
    currentBalance: 11567.50,
    unitValue: 1000,
    totalBets: 42,
    wonBets: 25,
    lostBets: 17,
    pushBets: 0,
    profitByMonth: [
      { month: 'Jan', profit: 450 },
      { month: 'Feb', profit: -320 },
      { month: 'Mar', profit: 890 },
      { month: 'Apr', profit: 547.50 },
    ],
    profitBySport: [
      { sport: 'NBA', profit: 780, bets: 18, garyNote: "Basketball is my bread and butter." },
      { sport: 'MLB', profit: 420, bets: 12, garyNote: "Been crushing baseball since the '70s." },
      { sport: 'NHL', profit: 170, bets: 8, garyNote: "Hockey's all about the home dogs." },
      { sport: 'NFL', profit: 197.50, bets: 4, garyNote: "Football is where the real money's at." },
    ],
    betTypePerformance: [
      { type: 'Spread', winRate: 62.5, profit: 680, garyNote: "Points matter, kid." },
      { type: 'Moneyline', winRate: 58.3, profit: 520, garyNote: "Straight winners, no questions asked." },
      { type: 'Over/Under', winRate: 55.0, profit: 230, garyNote: "I can smell a shootout from a mile away." },
      { type: 'Player Props', winRate: 66.7, profit: 420, garyNote: "I know these players better than their mothers." },
      { type: 'Game Props', winRate: 40.0, profit: -282.50, garyNote: "Even I get cute sometimes. Stick to the basics." },
    ],
    hotStreak: {
      sport: "NBA",
      wins: 5,
      profit: 780,
      garyQuote: "I've been hotter than a Vegas sidewalk in July."
    }
  };

  // Calculate performance metrics
  const winRate = (billFoldStats.wonBets / billFoldStats.totalBets * 100).toFixed(1);
  const roi = ((billFoldStats.currentBalance - billFoldStats.startingBalance) / billFoldStats.startingBalance * 100).toFixed(1);
  
  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(amount);
  };

  return (
    <div className="gary-card overflow-hidden shadow-xl">
      {/* Header */}
      <div className="gary-card-header p-6">
        <h2 className="text-2xl font-gary-heading text-gary-gold mb-2">BILLFOLD PERFORMANCE</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <div className="text-sm text-gary-gold/80">Current Bankroll</div>
            <div className="text-2xl font-bold text-white">{formatCurrency(billFoldStats.currentBalance)}</div>
          </div>
          <div>
            <div className="text-sm text-gary-gold/80">Starting Bankroll</div>
            <div className="text-2xl font-bold text-white">{formatCurrency(billFoldStats.startingBalance)}</div>
          </div>
          <div>
            <div className="text-sm text-gary-gold/80">Total Profit</div>
            <div className="text-2xl font-bold text-gary-gold">
              {formatCurrency(billFoldStats.currentBalance - billFoldStats.startingBalance)}
            </div>
          </div>
          <div>
            <div className="text-sm text-gary-gold/80">Unit Value</div>
            <div className="text-2xl font-bold text-white">{formatCurrency(billFoldStats.unitValue)}</div>
          </div>
        </div>
      </div>
      
      {/* Hot Streak */}
      {billFoldStats.hotStreak && (
        <div className="p-6 bg-gary-red/10 border-t border-gary-gold/20">
          <div className="flex items-center">
            <div className="w-12 h-12 rounded-full bg-gary-red/20 flex items-center justify-center mr-4">
              <svg className="w-6 h-6 text-gary-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"></path>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z"></path>
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-gary-heading text-gary-gold">HOT STREAK: {billFoldStats.hotStreak.sport}</h3>
              <p className="text-sm text-gary-gold/80">{billFoldStats.hotStreak.wins} straight wins, {formatCurrency(billFoldStats.hotStreak.profit)} profit</p>
              <p className="text-sm italic font-gary-quote text-gary-gold/80 mt-1">"{billFoldStats.hotStreak.garyQuote}"</p>
            </div>
          </div>
        </div>
      )}
      
      {/* Overall Stats */}
      <div className="grid grid-cols-3 gap-4 p-6 border-t border-gary-gold/20">
        <div className="text-center">
          <div className="text-gary-gold/80 text-sm mb-1 font-gary-heading">WIN RATE</div>
          <div className="text-2xl font-bold text-white">{winRate}%</div>
          <div className="text-xs text-gray-500">{billFoldStats.wonBets} of {billFoldStats.totalBets} bets</div>
        </div>
        <div className="text-center">
          <div className="text-gary-gold/80 text-sm mb-1 font-gary-heading">ROI</div>
          <div className="text-2xl font-bold text-gary-gold">+{roi}%</div>
          <div className="text-xs text-gray-500">Since inception</div>
        </div>
        <div className="text-center">
          <div className="text-gary-gold/80 text-sm mb-1 font-gary-heading">AVERAGE BET</div>
          <div className="text-2xl font-bold text-white">
            {formatCurrency((billFoldStats.unitValue * billFoldStats.totalBets) / billFoldStats.totalBets)}
          </div>
          <div className="text-xs text-gray-500">Per wager</div>
        </div>
      </div>
      
      {/* Performance by Sport */}
      <div className="p-6 border-t border-gary-gold/20">
        <h3 className="text-lg font-gary-heading text-gary-gold mb-4">PERFORMANCE BY SPORT</h3>
        <div className="space-y-4">
          {billFoldStats.profitBySport.map((sport, index) => (
            <div key={index}>
              <div className="flex justify-between mb-1">
                <span className="text-gray-300">{sport.sport}</span>
                <span className={sport.profit >= 0 ? 'text-gary-gold' : 'text-gary-red'}>
                  {formatCurrency(sport.profit)}
                </span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2.5">
                <div 
                  className={`h-2.5 rounded-full ${sport.profit >= 0 ? 'bg-gary-gold' : 'bg-gary-red'}`}
                  style={{ width: `${Math.min(Math.abs(sport.profit) / 10, 100)}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-xs mt-1">
                <span className="text-gray-500">{sport.bets} bets</span>
                {sport.garyNote && (
                  <span className="italic font-gary-quote text-gary-gold/80">"{sport.garyNote}"</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Bet Type Performance */}
      <div className="p-6 border-t border-gary-gold/20">
        <h3 className="text-lg font-gary-heading text-gary-gold mb-4">BET TYPE PERFORMANCE</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="text-gary-gold/80 text-sm">
                <th className="text-left pb-3 font-gary-heading">BET TYPE</th>
                <th className="text-right pb-3 font-gary-heading">WIN RATE</th>
                <th className="text-right pb-3 font-gary-heading">PROFIT/LOSS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gary-gold/10">
              {billFoldStats.betTypePerformance.map((betType, index) => (
                <tr key={index} className="text-gray-300">
                  <td className="py-3">
                    <div>{betType.type}</div>
                    {betType.garyNote && (
                      <div className="text-xs italic font-gary-quote text-gary-gold/80">"{betType.garyNote}"</div>
                    )}
                  </td>
                  <td className="text-right py-3">{betType.winRate}%</td>
                  <td className={`text-right py-3 ${betType.profit >= 0 ? 'text-gary-gold' : 'text-gary-red'}`}>
                    {formatCurrency(betType.profit)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Gary's Cigar Divider */}
      <div className="gary-cigar-divider mx-auto w-full max-w-screen-xl px-4 mt-2"></div>
    </div>
  );
};

export default BillFoldStats;
