import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAuth } from '../contexts/AuthContext';
import GaryAvatar from './GaryAvatar';

const Navigation = () => {
  const router = useRouter();
  const [showQuote, setShowQuote] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();
  
  // Show Gary's quote randomly
  useEffect(() => {
    const randomShowQuote = Math.random() > 0.7;
    if (randomShowQuote) {
      setShowQuote(true);
      const timer = setTimeout(() => {
        setShowQuote(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, []);
  
  const handleLogout = () => {
    logout();
    router.push('/login');
  };
  
  return (
    <nav className="bg-gray-900 text-white py-4 border-b border-gary-gold">
      <div className="container mx-auto px-4 flex flex-wrap items-center justify-between">
        <Link href="/" className="flex items-center group">
          <span className="flex items-center">
            <div className="relative mr-2">
              <GaryAvatar size="sm" withQuote={showQuote} className="transform group-hover:scale-110 transition-transform duration-300" />
            </div>
            <div>
              <div className="text-2xl font-gary-heading bg-gradient-to-r from-gary-gold to-amber-500 bg-clip-text text-transparent">
                Gary<span className="ml-1">A.I</span>
              </div>
              <div className="text-xs text-gray-400 ml-1 hidden sm:block">
                The Old-School Sports Bettor with A.I Intuition
              </div>
            </div>
          </span>
        </Link>
        
        <div className="flex space-x-1 md:space-x-4 text-sm mt-2 md:mt-0">
          <Link href="/" className={`px-2 py-1 rounded-md transition-colors ${router.pathname === '/' ? 'bg-gary-red text-gary-gold' : 'text-gray-300 hover:text-gary-gold hover:bg-gray-800'}`}>
            Home
          </Link>
          <Link href="/garys-picks" className={`px-2 py-1 rounded-md transition-colors ${router.pathname === '/garys-picks' ? 'bg-gary-red text-gary-gold' : 'text-gray-300 hover:text-gary-gold hover:bg-gray-800'}`}>
            Gary's Picks
          </Link>
          <Link href="/betting-board" className={`px-2 py-1 rounded-md transition-colors ${router.pathname === '/betting-board' ? 'bg-gary-red text-gary-gold' : 'text-gray-300 hover:text-gary-gold hover:bg-gray-800'}`}>
            Betting Board
          </Link>
          <Link href="/leaderboard" className={`px-2 py-1 rounded-md transition-colors ${router.pathname === '/leaderboard' ? 'bg-gary-red text-gary-gold' : 'text-gray-300 hover:text-gary-gold hover:bg-gray-800'}`}>
            Leaderboard
          </Link>
          <Link href="/garys-billfold" className={`px-2 py-1 rounded-md transition-colors ${router.pathname === '/garys-billfold' ? 'bg-gary-red text-gary-gold' : 'text-gray-300 hover:text-gary-gold hover:bg-gray-800'}`}>
            Gary's BillFold
          </Link>
          <Link href="/pick-generator" className={`px-2 py-1 rounded-md transition-colors ${router.pathname === '/pick-generator' ? 'bg-gary-red text-gary-gold' : 'text-gray-300 hover:text-gary-gold hover:bg-gray-800'}`}>
            Pick Generator
          </Link>
          <Link href="/learn-more" className={`px-2 py-1 rounded-md transition-colors ${router.pathname === '/learn-more' ? 'bg-gary-red text-gary-gold' : 'text-gray-300 hover:text-gary-gold hover:bg-gray-800'}`}>
            Learn More
          </Link>
          <Link href="/pricing" className={`px-2 py-1 rounded-md transition-colors ${router.pathname === '/pricing' ? 'bg-gary-red text-gary-gold' : 'text-gray-300 hover:text-gary-gold hover:bg-gray-800'}`}>
            Pricing
          </Link>
          
          {isAuthenticated ? (
            <div className="flex items-center space-x-2">
              <span className="text-gary-gold text-xs">{user?.username}</span>
              <button 
                onClick={handleLogout}
                className="px-2 py-1 rounded-md bg-gary-red text-white hover:bg-gary-red/80 transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link href="/login" className={`px-2 py-1 rounded-md transition-colors ${router.pathname === '/login' ? 'bg-gary-gold text-gray-900 font-bold' : 'bg-gary-gold text-gray-900 hover:bg-amber-500 font-bold'}`}>
              Sign In
            </Link>
          )}
        </div>
      </div>
      
      {/* Gary's Cigar Divider */}
      <div className="gary-cigar-divider mx-auto w-full max-w-screen-xl px-4 mt-2"></div>
    </nav>
  );
};

export default Navigation;
