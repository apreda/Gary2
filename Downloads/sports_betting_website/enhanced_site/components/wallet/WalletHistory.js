import React, { useState } from 'react';

const WalletHistory = () => {
  // In a real implementation, this would come from a database or API
  const [transactions, setTransactions] = useState([
    { id: 1, type: 'win', amount: 950, description: 'Celtics ML (-145)', date: 'Apr 06, 2025', sport: 'NBA' },
    { id: 2, type: 'loss', amount: -1100, description: 'Lakers +8.5 (-110)', date: 'Apr 05, 2025', sport: 'NBA' },
    { id: 3, type: 'win', amount: 1320, description: 'Yankees ML (-150)', date: 'Apr 04, 2025', sport: 'MLB' },
    { id: 4, type: 'win', amount: 870, description: 'Under 219.5 (-110)', date: 'Apr 03, 2025', sport: 'NBA' },
    { id: 5, type: 'loss', amount: -550, description: 'Warriors -6 (-110)', date: 'Apr 02, 2025', sport: 'NBA' },
    { id: 6, type: 'win', amount: 1050, description: 'Rangers ML (-175)', date: 'Apr 01, 2025', sport: 'NHL' },
    { id: 7, type: 'loss', amount: -880, description: 'Islanders +1.5 (-165)', date: 'Mar 31, 2025', sport: 'NHL' },
    { id: 8, type: 'win', amount: 760, description: 'Over 8.5 (-110)', date: 'Mar 30, 2025', sport: 'MLB' },
    { id: 9, type: 'win', amount: 1200, description: 'Stephen Curry Over 4.5 Threes (-135)', date: 'Mar 29, 2025', sport: 'NBA' },
    { id: 10, type: 'loss', amount: -1000, description: 'Fourth Quarter Highest Scoring (+180)', date: 'Mar 28, 2025', sport: 'NBA' },
    { id: 11, type: 'win', amount: 920, description: 'Knicks +3 (-110)', date: 'Mar 27, 2025', sport: 'NBA' },
    { id: 12, type: 'loss', amount: -770, description: 'Red Sox +1.5 (-155)', date: 'Mar 26, 2025', sport: 'MLB' },
  ]);

  const [filter, setFilter] = useState('all');
  
  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(amount);
  };

  // Filter transactions based on selected filter
  const filteredTransactions = filter === 'all' 
    ? transactions 
    : filter === 'wins' 
      ? transactions.filter(t => t.type === 'win')
      : transactions.filter(t => t.type === 'loss');

  // Calculate totals
  const totalWins = transactions.filter(t => t.type === 'win').reduce((sum, t) => sum + t.amount, 0);
  const totalLosses = transactions.filter(t => t.type === 'loss').reduce((sum, t) => sum + t.amount, 0);
  const netProfit = totalWins + totalLosses;

  return (
    <div className="bg-gray-900/50 backdrop-blur-lg border border-gray-800 rounded-xl overflow-hidden shadow-xl">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 p-6">
        <h2 className="text-2xl font-bold text-white mb-2">Transaction History</h2>
        <div className="flex space-x-2">
          <button 
            className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
              filter === 'all'
                ? 'bg-white/20 text-white'
                : 'text-gray-300 hover:text-white'
            }`}
            onClick={() => setFilter('all')}
          >
            All Transactions
          </button>
          <button 
            className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
              filter === 'wins'
                ? 'bg-green-500/20 text-green-400'
                : 'text-gray-300 hover:text-white'
            }`}
            onClick={() => setFilter('wins')}
          >
            Wins
          </button>
          <button 
            className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
              filter === 'losses'
                ? 'bg-red-500/20 text-red-400'
                : 'text-gray-300 hover:text-white'
            }`}
            onClick={() => setFilter('losses')}
          >
            Losses
          </button>
        </div>
      </div>
      
      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-4 p-6 border-b border-gray-800">
        <div className="text-center">
          <div className="text-gray-400 text-sm mb-1">Total Wins</div>
          <div className="text-2xl font-bold text-green-400">{formatCurrency(totalWins)}</div>
        </div>
        <div className="text-center">
          <div className="text-gray-400 text-sm mb-1">Total Losses</div>
          <div className="text-2xl font-bold text-red-400">{formatCurrency(totalLosses)}</div>
        </div>
        <div className="text-center">
          <div className="text-gray-400 text-sm mb-1">Net Profit</div>
          <div className={`text-2xl font-bold ${netProfit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {formatCurrency(netProfit)}
          </div>
        </div>
      </div>
      
      {/* Transactions List */}
      <div className="p-6">
        <div className="space-y-3">
          {filteredTransactions.length > 0 ? (
            filteredTransactions.map(transaction => (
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
                    <div className="flex items-center text-xs text-gray-500">
                      <span>{transaction.date}</span>
                      <span className="mx-2">•</span>
                      <span className="bg-gray-700 px-2 py-0.5 rounded">{transaction.sport}</span>
                    </div>
                  </div>
                </div>
                <div className={`font-bold ${
                  transaction.type === 'win' ? 'text-green-400' : 'text-red-400'
                }`}>
                  {transaction.type === 'win' ? '+' : ''}{formatCurrency(transaction.amount)}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-gray-500">
              No transactions found matching your filter.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WalletHistory;
