import React, { useState } from 'react';
import GaryAvatar from '../GaryAvatar';

const BillFoldCard = ({ compact = false }) => {
  // In a real implementation, this would come from a database or API
  const [billFoldData, setBillFoldData] = useState({
    startingBalance: 10000,
    currentBalance: 12500.75,
    unitValue: 1000,
    totalBets: 45,
    wonBets: 28,
    lostBets: 17,
    recentTransactions: [
      { id: 1, type: 'win', amount: 1250, description: 'Warriors ML (-180)', date: 'Apr 07, 2025', garyComment: "Knew Curry would show up tonight. Easy money." },
      { id: 2, type: 'win', amount: 950, description: 'Celtics ML (-145)', date: 'Apr 06, 2025', garyComment: "Boston at home? That's printing money, kid." },
      { id: 3, type: 'loss', amount: -1100, description: 'Lakers +8.5 (-110)', date: 'Apr 05, 2025', garyComment: "Refs had money on this one. We'll get 'em next time." },
      { id: 4, type: 'win', amount: 1320, description: 'Yankees ML (-150)', date: 'Apr 04, 2025', garyComment: "Pinstripes in April. Like taking candy from a baby." },
      { id: 5, type: 'win', amount: 870, description: 'Under 219.5 (-110)', date: 'Apr 03, 2025', garyComment: "Defense wins championships... and my bets." },
    ],
    garyMotto: "If you're scared, go bet on tennis."
  });

  // Calculate performance metrics
  const winRate = (billFoldData.wonBets / billFoldData.totalBets * 100).toFixed(1);
  const roi = ((billFoldData.currentBalance - billFoldData.startingBalance) / billFoldData.startingBalance * 100).toFixed(1);
  
  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(amount);
  };

  // Gary's commentary based on performance
  const getGaryCommentary = () => {
    if (roi > 20) return "I've been printing money faster than the Fed.";
    if (roi > 10) return "My bookie ain't happy with me lately.";
    if (roi > 0) return "We're up, but I'm just getting warmed up.";
    if (roi > -10) return "Minor setback for a major comeback.";
    return "Even DiMaggio had slumps. We're due for a heater.";
  };

  if (compact) {
    // Compact version for sidebar or floating widget
    return (
      <div className="gary-card p-4 shadow-xl">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-gary-heading text-gary-gold">GARY'S BILLFOLD</h3>
          <div className="w-8 h-8 rounded-full bg-gary-gold/20 flex items-center justify-center">
            <svg className="w-4 h-4 text-gary-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
          </div>
        </div>
        <div className="text-2xl font-bold text-gary-gold">
          {formatCurrency(billFoldData.currentBalance)}
        </div>
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>Win Rate: {winRate}%</span>
          <span>ROI: +{roi}%</span>
        </div>
        <div className="mt-2 text-xs italic text-gary-gold/80 font-gary-quote">
          "{billFoldData.garyMotto}"
        </div>
      </div>
    );
  }

  // Full version for dedicated BillFold page or section
  return (
    <div className="gary-card overflow-hidden shadow-xl">
      {/* Header */}
      <div className="gary-card-header p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <GaryAvatar size="md" withCigar={true} className="mr-4" />
            <div>
              <h2 className="text-2xl font-gary-heading text-gary-gold">GARY'S BILLFOLD</h2>
              <p className="text-sm text-gary-gold/80 font-gary-quote italic">"{getGaryCommentary()}"</p>
            </div>
          </div>
          <div className="bg-black/30 rounded-lg px-3 py-1 text-xs text-gary-gold border border-gary-gold/30">
            1 Unit = {formatCurrency(billFoldData.unitValue)}
          </div>
        </div>
        <div className="text-4xl font-bold text-gary-gold">
          {formatCurrency(billFoldData.currentBalance)}
        </div>
        <div className="text-sm text-gary-gold/60 mt-1">
          Starting Bankroll: {formatCurrency(billFoldData.startingBalance)}
        </div>
      </div>
      
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 p-6 border-t border-gary-gold/20">
        <div className="text-center">
          <div className="text-gary-gold/80 text-sm mb-1 font-gary-heading">WIN RATE</div>
          <div className="text-2xl font-bold text-white">{winRate}%</div>
          <div className="text-xs text-gray-500">{billFoldData.wonBets} of {billFoldData.totalBets} bets</div>
        </div>
        <div className="text-center">
          <div className="text-gary-gold/80 text-sm mb-1 font-gary-heading">ROI</div>
          <div className="text-2xl font-bold text-gary-gold">+{roi}%</div>
          <div className="text-xs text-gray-500">Since inception</div>
        </div>
        <div className="text-center">
          <div className="text-gary-gold/80 text-sm mb-1 font-gary-heading">PROFIT</div>
          <div className="text-2xl font-bold text-white">
            {formatCurrency(billFoldData.currentBalance - billFoldData.startingBalance)}
          </div>
          <div className="text-xs text-gray-500">Total earnings</div>
        </div>
      </div>
      
      {/* Recent Transactions */}
      <div className="p-6 border-t border-gary-gold/20">
        <h3 className="text-lg font-gary-heading text-gary-gold mb-4">RECENT ACTION</h3>
        <div className="space-y-3">
          {billFoldData.recentTransactions.map(transaction => (
            <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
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
                <div>
                  <div className="font-medium">{transaction.description}</div>
                  <div className="text-xs text-gray-500">{transaction.date}</div>
                  {transaction.garyComment && (
                    <div className="text-xs italic text-gary-gold/80 font-gary-quote mt-1">"{transaction.garyComment}"</div>
                  )}
                </div>
              </div>
              <div className={`font-bold ${
                transaction.type === 'win' ? 'text-gary-gold' : 'text-gary-red'
              }`}>
                {transaction.type === 'win' ? '+' : ''}{formatCurrency(transaction.amount)}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 text-center">
          <button className="gary-button text-sm">
            View All Action →
          </button>
        </div>
      </div>
      
      {/* Gary's Cigar Divider */}
      <div className="gary-cigar-divider mx-auto w-full max-w-screen-xl px-4 mt-2"></div>
    </div>
  );
};

export default BillFoldCard;
