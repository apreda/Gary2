import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import GaryAvatar from '../components/GaryAvatar';
import OptimizedSection from '../components/OptimizedSection';
import AnimatedCounter from '../components/AnimatedCounter';
import { BillFoldCard, BillFoldHistory, BillFoldStats } from '../components/billFold';

// Mock data for Gary's BillFold - this would come from the backend in production
const mockGaryBillFoldData = {
  initialBankroll: 10000,
  currentBankroll: 12450,
  totalBets: 87,
  wins: 52,
  losses: 35,
  roi: 24.5,
  winRate: 59.8,
  hotStreak: 6,
  transactions: [
    {
      id: 'bet-001',
      date: '2025-04-08',
      type: 'bet',
      description: 'Lakers -4.5 vs Nuggets',
      amount: 1000,
      result: 'win',
      profit: 910,
      garyComment: "Never doubt LeBron in a big game. That's a rookie mistake."
    },
    {
      id: 'bet-002',
      date: '2025-04-08',
      type: 'bet',
      description: 'Celtics vs Bucks OVER 224.5',
      amount: 1000,
      result: 'loss',
      profit: -1000,
      garyComment: "Sometimes the defense shows up. Can't win 'em all."
    },
    {
      id: 'bet-003',
      date: '2025-04-08',
      type: 'bet',
      description: 'Yankees ML vs Red Sox',
      amount: 1500,
      result: 'win',
      profit: 1200,
      garyComment: "Yankees in April? That's like taking candy from a baby."
    },
    {
      id: 'bet-004',
      date: '2025-04-07',
      type: 'bet',
      description: 'Chiefs -3 vs Raiders',
      amount: 2000,
      result: 'win',
      profit: 1820,
      garyComment: "Mahomes at home is the easiest money you'll ever make."
    },
    {
      id: 'bet-005',
      date: '2025-04-07',
      type: 'bet',
      description: 'Dodgers vs Giants UNDER 8.5',
      amount: 1000,
      result: 'loss',
      profit: -1000,
      garyComment: "Baseball unders are tricky. Pitchers have bad days too."
    },
    {
      id: 'bet-006',
      date: '2025-04-06',
      type: 'bet',
      description: 'Warriors +2.5 vs Suns',
      amount: 1500,
      result: 'win',
      profit: 1365,
      garyComment: "Curry in the clutch? That's why they call me Gary the Great."
    },
    {
      id: 'bet-007',
      date: '2025-04-06',
      type: 'bet',
      description: 'Packers ML vs Bears',
      amount: 1000,
      result: 'win',
      profit: 650,
      garyComment: "Packers over Bears is like taking candy from a baby."
    },
    {
      id: 'bet-008',
      date: '2025-04-05',
      type: 'bet',
      description: 'Mavericks vs Pelicans OVER 228.5',
      amount: 1000,
      result: 'loss',
      profit: -1000,
      garyComment: "Sometimes you zigged when you should've zagged."
    }
  ],
  sportPerformance: [
    { sport: 'NBA', bets: 35, winRate: 62.9, profit: 1850 },
    { sport: 'NFL', bets: 22, winRate: 59.1, profit: 1470 },
    { sport: 'MLB', bets: 20, winRate: 55.0, profit: 850 },
    { sport: 'NHL', bets: 10, winRate: 60.0, profit: 580 }
  ],
  betTypePerformance: [
    { type: 'Spread', bets: 40, winRate: 60.0, profit: 1730 },
    { type: 'Moneyline', bets: 25, winRate: 64.0, profit: 1850 },
    { type: 'Total', bets: 22, winRate: 54.5, profit: 1170 }
  ]
};

export default function GarysBillFoldPage() {
  const [garyData, setGaryData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    // In a real implementation, this would fetch from the backend
    // For now, we'll use the mock data with a slight delay to simulate loading
    const fetchGaryData = async () => {
      try {
        setLoading(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        setGaryData(mockGaryBillFoldData);
      } catch (err) {
        console.error('Error fetching Gary\'s BillFold data:', err);
        setError('Failed to load Gary\'s BillFold data. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchGaryData();
  }, []);
  
  return (
    <div className="min-h-screen bg-black text-white">
      <Head>
        <title>Gary's BillFold - Gary A.I</title>
        <meta name="description" content="Track Gary A.I's bankroll performance and betting history" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <OptimizedSection animation="fade-in">
            <div className="flex items-center mb-6">
              <GaryAvatar size="lg" withCigar={true} className="mr-4" />
              <div>
                <h1 className="text-3xl md:text-4xl font-gary-heading text-gary-gold">GARY'S BILLFOLD</h1>
                <p className="text-gary-gold/80 italic font-gary-quote">"If you're scared, go bet on tennis."</p>
              </div>
            </div>
            <p className="text-gray-400 mb-8">Track Gary's bankroll performance, bet history, and unit values over time. Starting with $10,000, see how Gary's picks perform in real money terms.</p>
          </OptimizedSection>
          
          <div className="grid grid-cols-1 gap-8">
            {loading ? (
              <>
                <OptimizedSection animation="fade-in" delay={200}>
                  <div className="h-64 bg-gray-800/50 rounded-xl animate-pulse"></div>
                </OptimizedSection>
                <OptimizedSection animation="fade-in" delay={400}>
                  <div className="h-64 bg-gray-800/50 rounded-xl animate-pulse"></div>
                </OptimizedSection>
                <OptimizedSection animation="fade-in" delay={600}>
                  <div className="h-64 bg-gray-800/50 rounded-xl animate-pulse"></div>
                </OptimizedSection>
              </>
            ) : error ? (
              <OptimizedSection animation="fade-in" delay={200}>
                <div className="bg-gary-red/10 border border-gary-red/40 rounded-xl p-6">
                  <h2 className="text-xl font-gary-heading text-gary-red mb-2">ERROR LOADING DATA</h2>
                  <p className="text-gray-300">{error}</p>
                </div>
              </OptimizedSection>
            ) : (
              <>
                <OptimizedSection animation="fade-in" delay={200}>
                  <div className="bg-gray-900 border border-gary-gold/20 rounded-xl p-6">
                    <h2 className="text-2xl font-gary-heading text-gary-gold mb-4">GARY'S BANKROLL</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-gray-800/50 p-6 rounded-lg">
                        <div className="text-sm text-gray-400 mb-1">STARTING BANKROLL</div>
                        <div className="text-3xl font-bold text-white mb-4">
                          <AnimatedCounter prefix="$" value={garyData.initialBankroll} />
                        </div>
                        <div className="text-sm text-gray-400 mb-1">CURRENT BANKROLL</div>
                        <div className="text-4xl font-bold text-gary-gold mb-2">
                          <AnimatedCounter prefix="$" value={garyData.currentBankroll} />
                        </div>
                        <div className="text-sm text-gary-gold/80">
                          {garyData.currentBankroll > garyData.initialBankroll ? (
                            <span className="text-green-500">+${garyData.currentBankroll - garyData.initialBankroll} profit</span>
                          ) : (
                            <span className="text-gary-red">-${garyData.initialBankroll - garyData.currentBankroll} loss</span>
                          )}
                        </div>
                      </div>
                      <div className="bg-gray-800/50 p-6 rounded-lg">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <div className="text-sm text-gray-400 mb-1">WIN RATE</div>
                            <div className="text-3xl font-bold text-white">
                              <AnimatedCounter value={garyData.winRate} suffix="%" />
                            </div>
                          </div>
                          <div>
                            <div className="text-sm text-gray-400 mb-1">ROI</div>
                            <div className="text-3xl font-bold text-white">
                              <AnimatedCounter value={garyData.roi} suffix="%" />
                            </div>
                          </div>
                          <div>
                            <div className="text-sm text-gray-400 mb-1">TOTAL BETS</div>
                            <div className="text-3xl font-bold text-white">
                              <AnimatedCounter value={garyData.totalBets} />
                            </div>
                          </div>
                          <div>
                            <div className="text-sm text-gray-400 mb-1">HOT STREAK</div>
                            <div className="text-3xl font-bold text-gary-gold">
                              <AnimatedCounter value={garyData.hotStreak} suffix=" wins" />
                            </div>
                          </div>
                        </div>
                        <div className="mt-4 pt-4 border-t border-gray-700">
                          <div className="text-sm text-gary-gold/80 italic font-gary-quote">
                            "I've been doing this since before you were born, kid. My gut's never wrong."
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </OptimizedSection>
                
                <OptimizedSection animation="fade-in" delay={400}>
                  <div className="bg-gray-900 border border-gary-gold/20 rounded-xl p-6">
                    <h2 className="text-2xl font-gary-heading text-gary-gold mb-4">PERFORMANCE BY SPORT</h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      {garyData.sportPerformance.map((sport, index) => (
                        <div key={sport.sport} className="bg-gray-800/50 p-4 rounded-lg">
                          <div className="text-xl font-bold text-gary-gold mb-2">{sport.sport}</div>
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <div className="text-xs text-gray-400">BETS</div>
                              <div className="text-lg font-bold text-white">{sport.bets}</div>
                            </div>
                            <div>
                              <div className="text-xs text-gray-400">WIN RATE</div>
                              <div className="text-lg font-bold text-white">{sport.winRate}%</div>
                            </div>
                            <div className="col-span-2">
                              <div className="text-xs text-gray-400">PROFIT/LOSS</div>
                              <div className={`text-lg font-bold ${sport.profit >= 0 ? 'text-green-500' : 'text-gary-red'}`}>
                                {sport.profit >= 0 ? '+' : ''}{sport.profit >= 0 ? '$' : '-$'}{Math.abs(sport.profit)}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 pt-4 border-t border-gray-700">
                      <div className="text-sm text-gary-gold/80 italic font-gary-quote">
                        {garyData.sportPerformance[0].sport === 'NBA' 
                          ? "Basketball is my bread and butter. I've forgotten more about the NBA than most people will ever know."
                          : "I've got a system for every sport. Been perfecting it for decades."}
                      </div>
                    </div>
                  </div>
                </OptimizedSection>
                
                <OptimizedSection animation="fade-in" delay={600}>
                  <div className="bg-gray-900 border border-gary-gold/20 rounded-xl p-6">
                    <h2 className="text-2xl font-gary-heading text-gary-gold mb-4">RECENT BETS</h2>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="text-left border-b border-gray-700">
                            <th className="pb-2 text-gray-400">DATE</th>
                            <th className="pb-2 text-gray-400">BET</th>
                            <th className="pb-2 text-gray-400">AMOUNT</th>
                            <th className="pb-2 text-gray-400">RESULT</th>
                            <th className="pb-2 text-gray-400">PROFIT/LOSS</th>
                          </tr>
                        </thead>
                        <tbody>
                          {garyData.transactions.slice(0, 5).map((transaction) => (
                            <tr key={transaction.id} className="border-b border-gray-800">
                              <td className="py-3 text-sm">{transaction.date}</td>
                              <td className="py-3">{transaction.description}</td>
                              <td className="py-3">${transaction.amount}</td>
                              <td className="py-3">
                                <span className={`px-2 py-1 rounded text-xs font-bold ${
                                  transaction.result === 'win' ? 'bg-green-900/30 text-green-500' : 'bg-gary-red/30 text-gary-red'
                                }`}>
                                  {transaction.result.toUpperCase()}
                                </span>
                              </td>
                              <td className={`py-3 ${transaction.profit >= 0 ? 'text-green-500' : 'text-gary-red'}`}>
                                {transaction.profit >= 0 ? '+' : ''}{transaction.profit >= 0 ? '$' : '-$'}{Math.abs(transaction.profit)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div className="mt-4 pt-4 border-t border-gray-700">
                      <div className="text-sm text-gary-gold/80 italic font-gary-quote">
                        "{garyData.transactions[0].garyComment}"
                      </div>
                    </div>
                  </div>
                </OptimizedSection>
                
                <OptimizedSection animation="fade-in" delay={800}>
                  <div className="bg-gray-900 border border-gary-gold/20 rounded-xl p-6">
                    <h2 className="text-2xl font-gary-heading text-gary-gold mb-4">GARY'S BETTING STRATEGY</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="bg-gray-800/50 p-4 rounded-lg">
                        <div className="text-xl font-bold text-gary-gold mb-2">Bankroll Management</div>
                        <p className="text-gray-300 mb-4">
                          Gary never bets more than 2% of his bankroll on a single play. This disciplined approach ensures long-term success.
                        </p>
                        <div className="text-sm text-gary-gold/80 italic">
                          "You don't go broke taking profits. You go broke chasing losses."
                        </div>
                      </div>
                      <div className="bg-gray-800/50 p-4 rounded-lg">
                        <div className="text-xl font-bold text-gary-gold mb-2">Value Betting</div>
                        <p className="text-gray-300 mb-4">
                          Gary doesn't bet on who will win, but on where the value lies compared to the odds. It's about the long game.
                        </p>
                        <div className="text-sm text-gary-gold/80 italic">
                          "I don't need to win every bet. I just need to win more than I lose."
                        </div>
                      </div>
                      <div className="bg-gray-800/50 p-4 rounded-lg">
                        <div className="text-xl font-bold text-gary-gold mb-2">Gut Instinct</div>
                        <p className="text-gray-300 mb-4">
                          After 40 years of betting, Gary's gut is rarely wrong. He combines data with instinct for the perfect pick.
                        </p>
                        <div className="text-sm text-gary-gold/80 italic">
                          "The numbers tell you what should happen. My gut tells you what will happen."
                        </div>
                      </div>
                    </div>
                  </div>
                </OptimizedSection>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
