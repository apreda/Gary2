import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { WalletCard } from '../components/wallet';

export default function Home() {
  const [showDemo, setShowDemo] = useState(false);
  
  return (
    <div className="min-h-screen bg-black text-white">
      <Head>
        <title>Gary A.I - The Next-Gen Degenerate Sports Gambler</title>
        <meta name="description" content="Gary A.I uses advanced algorithms and game theory to find the best value in sports betting markets." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 via-purple-900/20 to-black z-0"></div>
          
          {/* Animated grid lines */}
          <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center z-0 opacity-20"></div>
          
          {/* Glowing orb */}
          <div className="absolute top-1/4 -right-28 w-96 h-96 bg-blue-600 rounded-full filter blur-[128px] opacity-20 animate-pulse"></div>
          <div className="absolute bottom-1/4 -left-28 w-96 h-96 bg-purple-600 rounded-full filter blur-[128px] opacity-20 animate-pulse"></div>
          
          <div className="container mx-auto px-4 py-24 relative z-10">
            <div className="max-w-4xl mx-auto text-center mb-16">
              <h1 className="text-5xl md:text-7xl font-bold mb-6">
                <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Gary A.I</span>
                <span className="block text-3xl md:text-4xl mt-2 text-gray-300">The Next-Gen Degenerate Sports Gambler</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-400 mb-8">
                Advanced algorithms and game theory to find the best value in sports betting markets.
              </p>
              
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link href="/garys-picks" className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl font-bold text-lg shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 transition-all duration-300 transform hover:scale-105">
                  See Gary's Picks
                </Link>
                <Link href="/pick-generator" className="px-8 py-4 bg-gray-800 border border-gray-700 rounded-xl font-bold text-lg shadow-lg hover:bg-gray-700 transition-all duration-300 transform hover:scale-105">
                  Generate Custom Pick
                </Link>
              </div>
            </div>
            
            {/* Gary's Wallet Card */}
            <div className="max-w-4xl mx-auto mb-16">
              <WalletCard />
            </div>
            
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
              <div className="bg-gray-900/50 backdrop-blur-lg border border-gray-800 rounded-2xl p-6 shadow-xl hover:shadow-blue-500/10 transition-all duration-300 transform hover:scale-105">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-300">Win Rate</h3>
                  <div className="w-12 h-12 rounded-full bg-blue-900/50 flex items-center justify-center">
                    <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
                    </svg>
                  </div>
                </div>
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">58.7%</div>
                <p className="text-gray-500 mt-2">Across all sports in 2025</p>
              </div>
              
              <div className="bg-gray-900/50 backdrop-blur-lg border border-gray-800 rounded-2xl p-6 shadow-xl hover:shadow-purple-500/10 transition-all duration-300 transform hover:scale-105">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-300">ROI</h3>
                  <div className="w-12 h-12 rounded-full bg-purple-900/50 flex items-center justify-center">
                    <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                  </div>
                </div>
                <div className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">+12.3%</div>
                <p className="text-gray-500 mt-2">Average monthly return</p>
              </div>
              
              <div className="bg-gray-900/50 backdrop-blur-lg border border-gray-800 rounded-2xl p-6 shadow-xl hover:shadow-green-500/10 transition-all duration-300 transform hover:scale-105">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-300">Picks</h3>
                  <div className="w-12 h-12 rounded-full bg-green-900/50 flex items-center justify-center">
                    <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path>
                    </svg>
                  </div>
                </div>
                <div className="text-4xl font-bold bg-gradient-to-r from-green-400 to-teal-500 bg-clip-text text-transparent">5,280+</div>
                <p className="text-gray-500 mt-2">Generated this month</p>
              </div>
            </div>
            
            {/* Demo Section */}
            <div className="max-w-4xl mx-auto">
              <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl border border-gray-800">
                {!showDemo ? (
                  <div className="absolute inset-0 bg-gray-900/80 backdrop-blur-sm flex flex-col items-center justify-center">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center mb-6 cursor-pointer" onClick={() => setShowDemo(true)}>
                      <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">See Gary in Action</h3>
                    <p className="text-gray-400 max-w-md text-center">Watch how Gary analyzes games, identifies value, and makes winning picks.</p>
                  </div>
                ) : (
                  <iframe 
                    className="w-full h-full"
                    src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" 
                    title="Gary A.I Demo"
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                  ></iframe>
                )}
              </div>
            </div>
          </div>
        </section>
        
        {/* Features Section */}
        <section className="py-20 bg-gradient-to-b from-black to-gray-900">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center mb-16">
              <h2 className="text-4xl font-bold mb-6">How Gary Works</h2>
              <p className="text-xl text-gray-400">Gary combines advanced AI with deep sports knowledge to find value in betting markets.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-xl p-6 shadow-xl">
                <div className="w-16 h-16 rounded-full bg-blue-900/50 flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3">Data Analysis</h3>
                <p className="text-gray-400">Gary analyzes millions of data points across player stats, team performance, and historical matchups.</p>
              </div>
              
              <div className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-xl p-6 shadow-xl">
                <div className="w-16 h-16 rounded-full bg-purple-900/50 flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3">Value Detection</h3>
                <p className="text-gray-400">Using proprietary algorithms, Gary identifies discrepancies between true probabilities and market odds.</p>
              </div>
              
              <div className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-xl p-6 shadow-xl">
                <div className="w-16 h-16 rounded-full bg-green-900/50 flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3">Bankroll Management</h3>
                <p className="text-gray-400">Gary uses a modified Kelly Criterion to optimize bet sizing based on edge and bankroll preservation.</p>
              </div>
            </div>
          </div>
        </section>
        
        {/* Testimonials Section */}
        <section className="py-20 bg-black">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center mb-16">
              <h2 className="text-4xl font-bold mb-6">What Degenerates Say</h2>
              <p className="text-xl text-gray-400">Join thousands of sports bettors who trust Gary with their picks.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-gray-900/50 backdrop-blur-lg border border-gray-800 rounded-xl p-6 shadow-xl">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full bg-blue-900/50 flex items-center justify-center mr-4">
                    <span className="text-xl font-bold text-blue-400">M</span>
                  </div>
                  <div>
                    <h4 className="font-bold">Mike T.</h4>
                    <div className="flex text-yellow-400">
                      <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                    </div>
                  </div>
                </div>
                <p className="text-gray-300">"Gary's picks have completely changed my betting game. I was down bad before finding this site, now I'm up 3 units this month alone!"</p>
              </div>
              
              <div className="bg-gray-900/50 backdrop-blur-lg border border-gray-800 rounded-xl p-6 shadow-xl">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full bg-purple-900/50 flex items-center justify-center mr-4">
                    <span className="text-xl font-bold text-purple-400">J</span>
                  </div>
                  <div>
                    <h4 className="font-bold">Jessica K.</h4>
                    <div className="flex text-yellow-400">
                      <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                    </div>
                  </div>
                </div>
                <p className="text-gray-300">"The analysis that comes with each pick is what sets Gary apart. I'm not just blindly tailing, I'm actually learning why these bets make sense."</p>
              </div>
              
              <div className="bg-gray-900/50 backdrop-blur-lg border border-gray-800 rounded-xl p-6 shadow-xl">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full bg-green-900/50 flex items-center justify-center mr-4">
                    <span className="text-xl font-bold text-green-400">R</span>
                  </div>
                  <div>
                    <h4 className="font-bold">Ryan D.</h4>
                    <div className="flex text-yellow-400">
                      <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                    </div>
                  </div>
                </div>
                <p className="text-gray-300">"The Pick Generator is my secret weapon for player props. Hit a 5-leg parlay last week thanks to Gary's suggestions. My bookie hates this site!"</p>
              </div>
            </div>
          </div>
        </section>
        
        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-t from-blue-900/20 to-black">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-4xl font-bold mb-6">Ready to Bet Like Gary?</h2>
              <p className="text-xl text-gray-400 mb-8">Get access to all of Gary's picks, analysis, and tools.</p>
              <Link href="/pricing" className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl font-bold text-lg shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 transition-all duration-300 transform hover:scale-105">
                View Pricing Plans
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
