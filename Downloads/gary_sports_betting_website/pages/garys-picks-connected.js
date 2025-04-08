import React, { useState, useEffect } from 'react';
import { useDailyPicks } from '../hooks/useApi';
import { useAuth } from '../contexts/AuthContext';
import Head from 'next/head';
import GaryAvatar from '../components/GaryAvatar';
import OptimizedSection from '../components/OptimizedSection';
import PickCard from '../components/PickCard';
import PickCardSkeleton from '../components/PickCardSkeleton';

export default function GarysPicks() {
  const { isAuthenticated } = useAuth();
  const { picks, loading, error } = useDailyPicks();
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  
  useEffect(() => {
    // Show login prompt if user is not authenticated
    if (!isAuthenticated && picks.length > 0) {
      setShowLoginPrompt(true);
    }
  }, [isAuthenticated, picks]);
  
  return (
    <div className="min-h-screen bg-black text-white">
      <Head>
        <title>Gary's Daily Picks - Gary A.I</title>
        <meta name="description" content="Gary's 3 daily premium sports betting picks" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <OptimizedSection animation="fade-in">
            <div className="flex items-center mb-6">
              <GaryAvatar size="lg" withCigar={true} className="mr-4" />
              <div>
                <h1 className="text-3xl md:text-4xl font-gary-heading text-gary-gold">GARY'S DAILY PICKS</h1>
                <p className="text-gary-gold/80 italic font-gary-quote">"I've been doing this since before you were born, kid."</p>
              </div>
            </div>
            <p className="text-gray-400 mb-8">
              Every day at 9am ET, Gary releases his 3 premium picks. Ride or fade, the choice is yours.
            </p>
          </OptimizedSection>
          
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <OptimizedSection animation="fade-in" delay={200}>
                <PickCardSkeleton />
              </OptimizedSection>
              <OptimizedSection animation="fade-in" delay={400}>
                <PickCardSkeleton />
              </OptimizedSection>
              <OptimizedSection animation="fade-in" delay={600}>
                <PickCardSkeleton />
              </OptimizedSection>
            </div>
          ) : error ? (
            <OptimizedSection animation="fade-in" delay={200}>
              <div className="bg-gary-red/10 border border-gary-red/40 rounded-xl p-6">
                <h2 className="text-xl font-gary-heading text-gary-red mb-2">ERROR LOADING PICKS</h2>
                <p className="text-gray-300">{error}</p>
              </div>
            </OptimizedSection>
          ) : picks.length === 0 ? (
            <OptimizedSection animation="fade-in" delay={200}>
              <div className="bg-gary-red/10 border border-gary-gold/20 rounded-xl p-8 text-center">
                <h2 className="text-2xl font-gary-heading text-gary-gold mb-4">NO PICKS AVAILABLE</h2>
                <p className="text-gray-300 mb-6">
                  Gary is still analyzing today's games. Check back at 9am ET for today's premium picks.
                </p>
                <div className="gary-cigar-divider mx-auto w-1/2 my-6"></div>
                <p className="text-gary-gold/80 italic font-gary-quote">
                  "Good things come to those who wait. Great things come to those who bet with Gary."
                </p>
              </div>
            </OptimizedSection>
          ) : showLoginPrompt ? (
            <OptimizedSection animation="fade-in" delay={200}>
              <div className="bg-gary-red/10 border border-gary-gold/20 rounded-xl p-8 text-center">
                <h2 className="text-2xl font-gary-heading text-gary-gold mb-4">LOGIN REQUIRED</h2>
                <p className="text-gray-300 mb-6">
                  You need to login to view Gary's premium picks and track your performance.
                </p>
                <a 
                  href="/login" 
                  className="inline-block bg-gary-gold hover:bg-gary-gold/80 text-black font-bold py-3 px-6 rounded transition-colors"
                >
                  Login Now
                </a>
                <div className="gary-cigar-divider mx-auto w-1/2 my-6"></div>
                <p className="text-gary-gold/80 italic font-gary-quote">
                  "If you're scared, go bet on tennis."
                </p>
              </div>
            </OptimizedSection>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {picks.map((pick, index) => (
                <OptimizedSection key={pick._id || index} animation="fade-in" delay={200 * (index + 1)}>
                  <PickCard 
                    pick={pick}
                    isAuthenticated={isAuthenticated}
                  />
                </OptimizedSection>
              ))}
            </div>
          )}
          
          <OptimizedSection animation="fade-in" delay={800}>
            <div className="mt-12 bg-gary-red/10 border border-gary-gold/20 rounded-xl p-6">
              <h2 className="text-2xl font-gary-heading text-gary-gold mb-4">ABOUT GARY'S PICKS</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gray-800/50 p-4 rounded-lg">
                  <div className="text-xl font-bold text-gary-gold mb-2">The Algorithm</div>
                  <p className="text-gray-300">
                    Gary combines decades of betting experience with cutting-edge AI to identify value in the betting markets.
                  </p>
                </div>
                <div className="bg-gray-800/50 p-4 rounded-lg">
                  <div className="text-xl font-bold text-gary-gold mb-2">The Process</div>
                  <p className="text-gray-300">
                    Each day, Gary analyzes thousands of data points, trends, and matchups to find his 3 highest confidence plays.
                  </p>
                </div>
                <div className="bg-gray-800/50 p-4 rounded-lg">
                  <div className="text-xl font-bold text-gary-gold mb-2">The Results</div>
                  <p className="text-gray-300">
                    Gary's picks have consistently beaten the market, with a documented win rate of 57% over thousands of bets.
                  </p>
                </div>
              </div>
              <div className="text-center mt-6">
                <p className="text-sm text-gary-gold/80 font-gary-quote italic">
                  "My gut's never wrong. It's been right for 40 years and counting."
                </p>
              </div>
            </div>
          </OptimizedSection>
        </div>
      </main>
    </div>
  );
}
