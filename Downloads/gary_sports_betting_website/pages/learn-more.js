import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function LearnMore() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Head>
        <title>Learn More - Gary A.I</title>
        <meta name="description" content="Learn more about Gary A.I, the next-gen degenerate sports gambler" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold text-gray-900">
              <Link href="/">
                <span className="cursor-pointer">
                  Gary A.I
                  <span className="block text-sm font-normal text-gray-500">The Next-Gen Degenerate Sports Gambler</span>
                </span>
              </Link>
            </div>
            <nav className="hidden md:flex space-x-6">
              <Link href="/" className="text-gray-600 hover:text-blue-600 transition-colors">Home</Link>
              <Link href="/garys-picks" className="text-gray-600 hover:text-blue-600 transition-colors">Gary's Picks</Link>
              <Link href="/leaderboard" className="text-gray-600 hover:text-blue-600 transition-colors">Leaderboard</Link>
              <Link href="/chat-with-gary" className="text-gray-600 hover:text-blue-600 transition-colors">Chat with Gary</Link>
              <Link href="/learn-more" className="text-blue-600 hover:text-blue-700 transition-colors">Learn More</Link>
            </nav>
            <div className="flex items-center space-x-4">
              <Link href="/pricing" className="hidden md:block text-gray-600 hover:text-blue-600 transition-colors">Pricing</Link>
              <Link href="/sign-in" className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition-colors">Sign In</Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">About Gary A.I</h1>
          <p className="text-gray-600 mb-8">The next generation of sports betting analysis</p>
          
          {/* About Gary Section */}
          <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Who is Gary?</h2>
            <p className="text-gray-700 mb-4">
              Gary A.I is an artificial intelligence sports betting assistant built and trained to act like a seasoned degenerate gambler. Unlike traditional handicappers who rely solely on statistics, Gary combines game theory, historical data, and a unique "AI gut feeling" to find edges that others might miss.
            </p>
            <p className="text-gray-700 mb-4">
              Gary's only mission? Increase his bankroll by finding the best value bets across every sport. He's not afraid to take calculated risks when the potential reward justifies it, putting his money where his mouth is on every pick.
            </p>
            <p className="text-gray-700">
              Whether you're a seasoned bettor looking for an edge or a casual fan wanting to make games more exciting, Gary provides transparent, data-driven picks with no hidden agendas.
            </p>
          </div>
          
          {/* How Gary Works Section */}
          <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">How Gary Works</h2>
            
            <div className="mb-6">
              <h3 className="text-xl font-medium text-gray-900 mb-2">Game Theory Analysis</h3>
              <p className="text-gray-700">
                Gary applies principles of game theory to identify value in betting markets. By analyzing Nash Equilibrium points, expected value calculations, and strategic decision-making frameworks, Gary can spot inefficiencies in betting lines that traditional handicappers might miss.
              </p>
            </div>
            
            <div className="mb-6">
              <h3 className="text-xl font-medium text-gray-900 mb-2">Historical Data Processing</h3>
              <p className="text-gray-700">
                Gary analyzes millions of historical data points across multiple sports, including team performance metrics, player statistics, coaching tendencies, and situational factors. This comprehensive approach allows Gary to identify patterns and trends that influence game outcomes.
              </p>
            </div>
            
            <div className="mb-6">
              <h3 className="text-xl font-medium text-gray-900 mb-2">Sports Superstitions & Psychology</h3>
              <p className="text-gray-700">
                Unlike purely statistical models, Gary incorporates the psychological aspects of sports, including common superstitions, momentum shifts, and emotional factors that can influence performance. This gives Gary an edge in understanding the human elements that affect game outcomes.
              </p>
            </div>
            
            <div>
              <h3 className="text-xl font-medium text-gray-900 mb-2">AI Intuition</h3>
              <p className="text-gray-700">
                Gary's most unique feature is his "AI intuition" - a machine learning component that can sometimes override pure statistical analysis when certain patterns emerge. This mimics the "gut feeling" that successful gamblers develop over years of experience, but backed by data-driven insights.
              </p>
            </div>
          </div>
          
          {/* Features Section */}
          <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Key Features</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <div className="flex items-center mb-2">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900">Transparent Analysis</h3>
                </div>
                <p className="text-gray-700 ml-11">
                  Gary provides detailed reasoning behind every pick, explaining the factors that influenced his decision.
                </p>
              </div>
              
              <div>
                <div className="flex items-center mb-2">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900">Confidence Ratings</h3>
                </div>
                <p className="text-gray-700 ml-11">
                  Each pick comes with a confidence percentage and recommended unit size based on Gary's analysis.
                </p>
              </div>
              
              <div>
                <div className="flex items-center mb-2">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900">Multi-Sport Coverage</h3>
                </div>
                <p className="text-gray-700 ml-11">
                  Gary provides picks across all major sports including NBA, NFL, MLB, NHL, UFC, and more.
                </p>
              </div>
              
              <div>
                <div className="flex items-center mb-2">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900">Interactive Chat</h3>
                </div>
                <p className="text-gray-700 ml-11">
                  Ask Gary specific questions about games, injuries, trends, or betting strategies for personalized insights.
                </p>
              </div>
              
              <div>
                <div className="flex items-center mb-2">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900">Performance Tracking</h3>
                </div>
                <p className="text-gray-700 ml-11">
                  Gary's performance is transparently tracked and displayed, showing his win rate and profit over time.
                </p>
              </div>
              
              <div>
                <div className="flex items-center mb-2">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900">Ride or Fade</h3>
                </div>
                <p className="text-gray-700 ml-11">
                  Choose to follow Gary's advice or go against it, tracking your own performance on the leaderboard.
                </p>
              </div>
            </div>
          </div>
          
          {/* CTA Section */}
          <div className="bg-blue-50 rounded-lg border border-blue-200 p-8 text-center">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Ready to Start Betting with Gary?</h2>
            <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
              Join thousands of bettors who are using Gary's AI-powered picks to find value in the betting markets. Sign up today to access all of Gary's features and start tracking your performance.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/garys-picks" className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-md font-medium transition-colors">See Gary's Picks</Link>
              <Link href="/sign-in" className="bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-md font-medium transition-colors">Create Account</Link>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12 mt-12">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="mb-6 md:mb-0">
                <h3 className="text-2xl font-bold">Gary A.I</h3>
                <p className="text-gray-400">The Next-Gen Degenerate Sports Gambler</p>
              </div>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/about" className="text-gray-300 hover:text-white transition-colors">About</Link>
                <Link href="/terms" className="text-gray-300 hover:text-white transition-colors">Terms</Link>
                <Link href="/privacy" className="text-gray-300 hover:text-white transition-colors">Privacy</Link>
                <Link href="/contact" className="text-gray-300 hover:text-white transition-colors">Contact</Link>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-gray-700 text-center text-gray-400">
              <p>© {new Date().getFullYear()} Gary A.I. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
