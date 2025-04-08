import React, { useState } from 'react';

const WalletCard = ({ compact = false }) => {
  // In a real implementation, this would come from a database or API
  const [walletData, setWalletData] = useState({
    startingBalance: 10000,
    currentBalance: 12500.75,
    unitValue: 1000,
    totalBets: 45,
    wonBets: 28,
    lostBets: 17,
    recentTransactions: [
      { id: 1, type: 'win', amount: 1250, description: 'Warriors ML (-180)', date: 'Apr 07, 2025' },
      { id: 2, type: 'win', amount: 950, description: 'Celtics ML (-145)', date: 'Apr 06, 2025' },
      { id: 3, type: 'loss', amount: -1100, description: 'Lakers +8.5 (-110)', date: 'Apr 05, 2025' },
      { id: 4, type: 'win', amount: 1320, description: 'Yankees ML (-150)', date: 'Apr 04, 2025' },
      { id: 5, type: 'win', amount: 870, description: 'Under 219.5 (-110)', date: 'Apr 03, 2025' },
    ]
  });

  // Calculate performance metrics
  const winRate = (walletData.wonBets / walletData.totalBets * 100).toFixed(1);
  const roi = ((walletData.currentBalance - walletData.startingBalance) / walletData.startingBalance * 100).toFixed(1);
  
  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(amount);
  };

  if (compact) {
    // Compact version for sidebar or floating widget
    return (
      <div className="bg-gray-900/50 backdrop-blur-lg border border-gray-800 rounded-xl p-4 shadow-xl">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-bold text-gray-300">Gary's Wallet</h3>
          <div className="w-8 h-8 rounded-full bg-green-900/50 flex items-center justify-center">
            <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
          </div>
        </div>
        <div className="text-2xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
          {formatCurrency(walletData.currentBalance)}
        </div>
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>Win Rate: {winRate}%</span>
          <span>ROI: +{roi}%</span>
        </div>
      </div>
    );
  }

  // Full version for dedicated wallet page or section
  return (
    <div className="bg-gray-900/50 backdrop-blur-lg border border-gray-800 rounded-xl overflow-hidden shadow-xl">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 p-6">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-2xl font-bold text-white">Gary's Wallet</h2>
          <div className="bg-black/30 rounded-lg px-3 py-1 text-xs text-gray-300">
            1 Unit = {formatCurrency(walletData.unitValue)}
          </div>
        </div>
        <div className="text-4xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
          {formatCurrency(walletData.currentBalance)}
        </div>
        <div className="text-sm text-gray-400 mt-1">
          Starting Balance: {formatCurrency(walletData.startingBalance)}
        </div>
      </div>
      
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 p-6 border-b border-gray-800">
        <div className="text-center">
          <div className="text-gray-400 text-sm mb-1">Win Rate</div>
          <div className="text-2xl font-bold text-white">{winRate}%</div>
          <div className="text-xs text-gray-500">{walletData.wonBets} of {walletData.totalBets} bets</div>
        </div>
        <div className="text-center">
          <div className="text-gray-400 text-sm mb-1">ROI</div>
          <div className="text-2xl font-bold text-green-400">+{roi}%</div>
          <div className="text-xs text-gray-500">Since inception</div>
        </div>
        <div className="text-center">
          <div className="text-gray-400 text-sm mb-1">Profit</div>
          <div className="text-2xl font-bold text-white">
            {formatCurrency(walletData.currentBalance - walletData.startingBalance)}
          </div>
          <div className="text-xs text-gray-500">Total earnings</div>
        </div>
      </div>
      
      {/* Recent Transactions */}
      <div className="p-6">
        <h3 className="text-lg font-bold text-gray-300 mb-4">Recent Transactions</h3>
        <div className="space-y-3">
          {walletData.recentTransactions.map(transaction => (
            <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
              <div className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-3 ${
                  transaction.type === 'win' ? 'bg-green-900/50' : 'bg-red-900/50'
                }`}>
                  {transaction.type === 'win' ? (
                    <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path>
                    </svg>
                  ) : (
                    <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
                    </svg>
                  )}
                </div>
                <div>
                  <div className="font-medium">{transaction.description}</div>
                  <div className="text-xs text-gray-500">{transaction.date}</div>
                </div>
              </div>
              <div className={`font-bold ${
                transaction.type === 'win' ? 'text-green-400' : 'text-red-400'
              }`}>
                {transaction.type === 'win' ? '+' : ''}{formatCurrency(transaction.amount)}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 text-center">
          <button className="text-blue-400 text-sm hover:text-blue-300 transition-colors">
            View All Transactions →
          </button>
        </div>
      </div>
    </div>
  );
};

export default WalletCard;
