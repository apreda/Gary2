import React from 'react';
import Head from 'next/head';
import LeaderboardComponent from '../components/LeaderboardComponent';
import GaryAvatar from '../components/GaryAvatar';
import OptimizedSection from '../components/OptimizedSection';
import AnimatedCounter from '../components/AnimatedCounter';

export default function Leaderboard() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Head>
        <title>Leaderboard - Gary A.I</title>
        <meta name="description" content="Compete with other bettors by riding or fading Gary's daily picks" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <OptimizedSection animation="fade-in">
            <div className="flex items-center mb-6">
              <GaryAvatar size="lg" withCigar={true} className="mr-4" />
              <div>
                <h1 className="text-3xl md:text-4xl font-gary-heading text-gary-gold">GARY'S LEADERBOARD</h1>
                <p className="text-gary-gold/80 italic font-gary-quote">"Ride or fade, just don't sit on the sidelines."</p>
              </div>
            </div>
            <p className="text-gray-400 mb-8">Compete with other bettors by riding or fading Gary's daily picks. Earn points, climb the ranks, and unlock exclusive badges.</p>
          </OptimizedSection>
          
          <OptimizedSection animation="fade-in" delay={200}>
            <LeaderboardComponent />
          </OptimizedSection>
          
          <OptimizedSection animation="fade-in" delay={400} className="stagger-fade-in">
            <div className="mt-8 bg-gary-red/10 border border-gary-gold/20 rounded-xl p-6">
              <h2 className="text-2xl font-gary-heading text-gary-gold mb-4">WEEKLY PRIZES</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gray-800/50 p-4 rounded-lg text-center pulse">
                  <div className="text-4xl mb-2">🥇</div>
                  <div className="text-xl font-bold text-gary-gold mb-1">1st Place</div>
                  <div className="text-sm text-gray-300 mb-2">Top Rider or Fader</div>
                  <div className="text-lg font-bold text-white">
                    <AnimatedCounter value={1000} suffix=" Bonus Points" />
                  </div>
                  <div className="text-sm text-gary-gold/80">+ Exclusive Gold Badge</div>
                </div>
                <div className="bg-gray-800/50 p-4 rounded-lg text-center">
                  <div className="text-4xl mb-2">🥈</div>
                  <div className="text-xl font-bold text-gary-gold mb-1">2nd Place</div>
                  <div className="text-sm text-gray-300 mb-2">Runner-up</div>
                  <div className="text-lg font-bold text-white">
                    <AnimatedCounter value={500} suffix=" Bonus Points" />
                  </div>
                  <div className="text-sm text-gary-gold/80">+ Silver Badge</div>
                </div>
                <div className="bg-gray-800/50 p-4 rounded-lg text-center">
                  <div className="text-4xl mb-2">🥉</div>
                  <div className="text-xl font-bold text-gary-gold mb-1">3rd Place</div>
                  <div className="text-sm text-gray-300 mb-2">Bronze Finisher</div>
                  <div className="text-lg font-bold text-white">
                    <AnimatedCounter value={250} suffix=" Bonus Points" />
                  </div>
                  <div className="text-sm text-gary-gold/80">+ Bronze Badge</div>
                </div>
              </div>
              <div className="text-center mt-6">
                <p className="text-sm text-gary-gold/80 font-gary-quote italic">"You want the glory? You gotta earn it, kid."</p>
              </div>
            </div>
          </OptimizedSection>
        </div>
      </main>
    </div>
  );
}
