import React, { useState, useEffect } from 'react';
import { useBillFold } from '../hooks/useApi';
import { useAuth } from '../contexts/AuthContext';
import Head from 'next/head';
import GaryAvatar from '../components/GaryAvatar';
import OptimizedSection from '../components/OptimizedSection';
import AnimatedCounter from '../components/AnimatedCounter';
import { BillFoldCard, BillFoldHistory, BillFoldStats } from '../components/billFold';

export default function GarysBillFoldPage() {
  const { isAuthenticated } = useAuth();
  const { transactions, summary, loading, error } = useBillFold();
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  
  useEffect(() => {
    // Show login prompt if user is not authenticated
    if (!isAuthenticated) {
      setShowLoginPrompt(true);
    }
  }, [isAuthenticated]);
  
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
            <p className="text-gray-400 mb-8">Track Gary's bankroll performance, bet history, and unit values over time.</p>
          </OptimizedSection>
          
          {showLoginPrompt ? (
            <OptimizedSection animation="fade-in" delay={200}>
              <div className="bg-gary-red/10 border border-gary-gold/20 rounded-xl p-8 text-center">
                <h2 className="text-2xl font-gary-heading text-gary-gold mb-4">LOGIN REQUIRED</h2>
                <p className="text-gray-300 mb-6">
                  You need to login to view Gary's BillFold and track your betting performance.
                </p>
                <a 
                  href="/login" 
                  className="inline-block bg-gary-gold hover:bg-gary-gold/80 text-black font-bold py-3 px-6 rounded transition-colors"
                >
                  Login Now
                </a>
              </div>
            </OptimizedSection>
          ) : (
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
                    <BillFoldCard data={summary} />
                  </OptimizedSection>
                  
                  <OptimizedSection animation="fade-in" delay={400}>
                    <BillFoldStats data={summary} />
                  </OptimizedSection>
                  
                  <OptimizedSection animation="fade-in" delay={600}>
                    <BillFoldHistory transactions={transactions} />
                  </OptimizedSection>
                </>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
