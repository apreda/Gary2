import React from 'react';

const WalletStats = () => {
  // In a real implementation, this would come from a database or API
  const walletStats = {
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
      { sport: 'NBA', profit: 780, bets: 18 },
      { sport: 'MLB', profit: 420, bets: 12 },
      { sport: 'NHL', profit: 170, bets: 8 },
      { sport: 'NFL', profit: 197.50, bets: 4 },
    ],
    betTypePerformance: [
      { type: 'Spread', winRate: 62.5, profit: 680 },
      { type: 'Moneyline', winRate: 58.3, profit: 520 },
      { type: 'Over/Under', winRate: 55.0, profit: 230 },
      { type: 'Player Props', winRate: 66.7, profit: 420 },
      { type: 'Game Props', winRate: 40.0, profit: -282.50 },
    ]
  };

  // Calculate performance metrics
  const winRate = (walletStats.wonBets / walletStats.totalBets * 100).toFixed(1);
  const roi = ((walletStats.currentBalance - walletStats.startingBalance) / walletStats.startingBalance * 100).toFixed(1);
  
  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(amount);
  };

  return (
    <div className="bg-gray-900/50 backdrop-blur-lg border border-gray-800 rounded-xl overflow-hidden shadow-xl">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 p-6">
        <h2 className="text-2xl font-bold text-white mb-2">Wallet Performance</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <div className="text-sm text-gray-400">Current Balance</div>
            <div className="text-2xl font-bold text-white">{formatCurrency(walletStats.currentBalance)}</div>
          </div>
          <div>
            <div className="text-sm text-gray-400">Starting Balance</div>
            <div className="text-2xl font-bold text-white">{formatCurrency(walletStats.startingBalance)}</div>
          </div>
          <div>
            <div className="text-sm text-gray-400">Total Profit</div>
            <div className="text-2xl font-bold text-green-400">
              {formatCurrency(walletStats.currentBalance - walletStats.startingBalance)}
            </div>
          </div>
          <div>
            <div className="text-sm text-gray-400">Unit Value</div>
            <div className="text-2xl font-bold text-white">{formatCurrency(walletStats.unitValue)}</div>
          </div>
        </div>
      </div>
      
      {/* Overall Stats */}
      <div className="grid grid-cols-3 gap-4 p-6 border-b border-gray-800">
        <div className="text-center">
          <div className="text-gray-400 text-sm mb-1">Win Rate</div>
          <div className="text-2xl font-bold text-white">{winRate}%</div>
          <div className="text-xs text-gray-500">{walletStats.wonBets} of {walletStats.totalBets} bets</div>
        </div>
        <div className="text-center">
          <div className="text-gray-400 text-sm mb-1">ROI</div>
          <div className="text-2xl font-bold text-green-400">+{roi}%</div>
          <div className="text-xs text-gray-500">Since inception</div>
        </div>
        <div className="text-center">
          <div className="text-gray-400 text-sm mb-1">Average Bet Size</div>
          <div className="text-2xl font-bold text-white">
            {formatCurrency((walletStats.unitValue * walletStats.totalBets) / walletStats.totalBets)}
          </div>
          <div className="text-xs text-gray-500">Per wager</div>
        </div>
      </div>
      
      {/* Performance by Sport */}
      <div className="p-6 border-b border-gray-800">
        <h3 className="text-lg font-bold text-gray-300 mb-4">Performance by Sport</h3>
        <div className="space-y-4">
          {walletStats.profitBySport.map((sport, index) => (
            <div key={index}>
              <div className="flex justify-between mb-1">
                <span className="text-gray-300">{sport.sport}</span>
                <span className={sport.profit >= 0 ? 'text-green-400' : 'text-red-400'}>
                  {formatCurrency(sport.profit)}
                </span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2.5">
                <div 
                  className={`h-2.5 rounded-full ${sport.profit >= 0 ? 'bg-green-500' : 'bg-red-500'}`}
                  style={{ width: `${Math.min(Math.abs(sport.profit) / 10, 100)}%` }}
                ></div>
              </div>
              <div className="text-xs text-gray-500 mt-1">{sport.bets} bets</div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Bet Type Performance */}
      <div className="p-6">
        <h3 className="text-lg font-bold text-gray-300 mb-4">Bet Type Performance</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="text-gray-400 text-sm">
                <th className="text-left pb-3">Bet Type</th>
                <th className="text-right pb-3">Win Rate</th>
                <th className="text-right pb-3">Profit/Loss</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {walletStats.betTypePerformance.map((betType, index) => (
                <tr key={index} className="text-gray-300">
                  <td className="py-3">{betType.type}</td>
                  <td className="text-right py-3">{betType.winRate}%</td>
                  <td className={`text-right py-3 ${betType.profit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {formatCurrency(betType.profit)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default WalletStats;
