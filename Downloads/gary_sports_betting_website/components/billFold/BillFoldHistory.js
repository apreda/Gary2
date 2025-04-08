import React from 'react';

const BillFoldHistory = () => {
  // In a real implementation, this would come from a database or API
  const transactionHistory = [
    { id: 1, type: 'win', amount: 1250, description: 'Warriors ML (-180)', date: 'Apr 07, 2025', garyComment: "Knew Curry would show up tonight. Easy money." },
    { id: 2, type: 'win', amount: 950, description: 'Celtics ML (-145)', date: 'Apr 06, 2025', garyComment: "Boston at home? That's printing money, kid." },
    { id: 3, type: 'loss', amount: -1100, description: 'Lakers +8.5 (-110)', date: 'Apr 05, 2025', garyComment: "Refs had money on this one. We'll get 'em next time." },
    { id: 4, type: 'win', amount: 1320, description: 'Yankees ML (-150)', date: 'Apr 04, 2025', garyComment: "Pinstripes in April. Like taking candy from a baby." },
    { id: 5, type: 'win', amount: 870, description: 'Under 219.5 (-110)', date: 'Apr 03, 2025', garyComment: "Defense wins championships... and my bets." },
    { id: 6, type: 'loss', amount: -900, description: 'Dodgers -1.5 (-110)', date: 'Apr 02, 2025', garyComment: "Baseball and run lines don't mix. Stick to ML next time." },
    { id: 7, type: 'win', amount: 1050, description: 'Nuggets ML (+105)', date: 'Apr 01, 2025', garyComment: "Jokic is money in the bank. Always has been." },
    { id: 8, type: 'win', amount: 780, description: 'Oilers ML (-130)', date: 'Mar 31, 2025', garyComment: "Canadian teams in hockey? That's my bread and butter." },
    { id: 9, type: 'loss', amount: -1000, description: 'Bucks -4.5 (-110)', date: 'Mar 30, 2025', garyComment: "Sometimes the sharps know something we don't." },
    { id: 10, type: 'win', amount: 1150, description: 'Chiefs ML (-115)', date: 'Mar 29, 2025', garyComment: "Mahomes is the new Brady. Bet on greatness." },
  ];

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(amount);
  };

  // Calculate total profit/loss
  const totalProfit = transactionHistory.reduce((sum, transaction) => sum + transaction.amount, 0);

  return (
    <div className="gary-card overflow-hidden shadow-xl">
      {/* Header */}
      <div className="gary-card-header p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-gary-heading text-gary-gold">BETTING HISTORY</h2>
          <div className={`px-4 py-2 rounded-full ${totalProfit >= 0 ? 'bg-gary-gold/20 text-gary-gold' : 'bg-gary-red/20 text-gary-red'} font-bold`}>
            {totalProfit >= 0 ? '+' : ''}{formatCurrency(totalProfit)}
          </div>
        </div>
        <p className="text-gary-gold/80 text-sm italic font-gary-quote mt-2">
          "You don't count the wins, you count the money."
        </p>
      </div>
      
      {/* Filters */}
      <div className="flex items-center space-x-2 px-6 py-3 border-t border-gary-gold/20 bg-gray-900/50">
        <button className="gary-button-small bg-gary-gold text-black">All Bets</button>
        <button className="gary-button-small">Wins</button>
        <button className="gary-button-small">Losses</button>
        <div className="ml-auto">
          <select className="gary-select text-sm">
            <option>All Sports</option>
            <option>NBA</option>
            <option>MLB</option>
            <option>NFL</option>
            <option>NHL</option>
          </select>
        </div>
      </div>
      
      {/* Transaction List */}
      <div className="divide-y divide-gary-gold/10">
        {transactionHistory.map(transaction => (
          <div key={transaction.id} className="p-4 hover:bg-gray-800/30 transition-colors">
            <div className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-3 ${
                transaction.type === 'win' ? 'bg-gary-gold/20 text-gary-gold' : 'bg-gary-red/20 text-gary-red'
              }`}>
                {transaction.type === 'win' ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path>
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
                  </svg>
                )}
              </div>
              <div className="flex-1">
                <div className="flex justify-between">
                  <span className="font-medium text-white">{transaction.description}</span>
                  <span className={`font-bold ${
                    transaction.type === 'win' ? 'text-gary-gold' : 'text-gary-red'
                  }`}>
                    {transaction.type === 'win' ? '+' : ''}{formatCurrency(transaction.amount)}
                  </span>
                </div>
                <div className="flex justify-between text-sm mt-1">
                  <span className="text-gray-500">{transaction.date}</span>
                  {transaction.garyComment && (
                    <span className="italic font-gary-quote text-gary-gold/80">"{transaction.garyComment}"</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Pagination */}
      <div className="p-4 border-t border-gary-gold/20 flex justify-between items-center">
        <button className="gary-button-small" disabled>Previous</button>
        <div className="text-sm text-gary-gold/80">Page 1 of 5</div>
        <button className="gary-button-small">Next</button>
      </div>
      
      {/* Gary's Cigar Divider */}
      <div className="gary-cigar-divider mx-auto w-full max-w-screen-xl px-4 mt-2"></div>
    </div>
  );
};

export default BillFoldHistory;
