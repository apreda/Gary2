import React from 'react';
import Head from 'next/head';
import { WalletCard, WalletHistory, WalletStats } from '../components/wallet';

export default function Wallet() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Head>
        <title>Gary's Wallet - Gary A.I</title>
        <meta name="description" content="Track Gary A.I's bankroll performance and betting history" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-6">Gary's Wallet</h1>
          <p className="text-gray-400 mb-8">Track Gary's bankroll performance, bet history, and unit values over time.</p>
          
          <div className="grid grid-cols-1 gap-8">
            {/* Wallet Card */}
            <WalletCard />
            
            {/* Wallet Stats */}
            <WalletStats />
            
            {/* Transaction History */}
            <WalletHistory />
          </div>
        </div>
      </main>
    </div>
  );
}
