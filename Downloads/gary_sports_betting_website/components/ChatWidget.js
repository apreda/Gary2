import React, { useState } from 'react';
import { useRouter } from 'next/router';
import GaryAvatar from './GaryAvatar';

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const handleOpenPickGenerator = () => {
    router.push('/pick-generator');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Button */}
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 rounded-full bg-gary-red text-gary-gold flex items-center justify-center shadow-lg hover:shadow-amber-500/20 transition-all duration-300 group"
          aria-label="Ask Gary"
        >
          <GaryAvatar size="sm" withCigar={true} className="transform group-hover:scale-110 transition-transform duration-300" />
          <span className="absolute -top-10 right-0 bg-black text-gary-gold text-sm py-1 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap font-gary-quote">Ask Gary</span>
        </button>
      )}

      {/* Quick Access Menu */}
      {isOpen && (
        <div className="w-80 sm:w-96 gary-card flex flex-col animate-fade-in">
          {/* Menu Header */}
          <div className="gary-card-header flex justify-between items-center">
            <div className="flex items-center">
              <div className="mr-3">
                <GaryAvatar size="sm" withCigar={true} />
              </div>
              <div>
                <h3 className="font-gary-heading text-xl">GARY A.I</h3>
                <p className="text-xs text-gary-gold/80 font-gary-quote">The Wallet Has Spoken</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-gary-gold/80 hover:text-gary-gold transition-colors"
              aria-label="Close menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>

          {/* Menu Options */}
          <div className="p-4 bg-gray-900">
            <button 
              onClick={handleOpenPickGenerator}
              className="gary-button w-full flex items-center justify-center mb-4"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
              </svg>
              Generate a Pick
            </button>
            
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => {
                  router.push('/garys-picks');
                  setIsOpen(false);
                }}
                className="bg-gary-navy hover:bg-gary-navy/80 text-gary-gold py-3 px-4 rounded-md shadow-md flex flex-col items-center justify-center transition-colors"
              >
                <svg className="w-5 h-5 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
                </svg>
                Today's Picks
              </button>
              
              <button 
                onClick={() => {
                  router.push('/betting-board');
                  setIsOpen(false);
                }}
                className="bg-gary-navy hover:bg-gary-navy/80 text-gary-gold py-3 px-4 rounded-md shadow-md flex flex-col items-center justify-center transition-colors"
              >
                <svg className="w-5 h-5 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                </svg>
                Betting Board
              </button>
            </div>
            
            <div className="gary-cigar-divider my-4"></div>
            
            <div className="text-gary-gold">
              <h4 className="text-sm font-gary-heading mb-2">GARY'S WISDOM</h4>
              <p className="text-xs text-gary-gold/80 mb-2 font-gary-quote italic">
                "I've been betting spreads while you were learning fractions. Ride with me or cry later, kid."
              </p>
              <p className="text-xs text-gary-gold/80">
                Gary is your cigar-smoking, old-school sports betting uncle with decades of experience and a gut that's never wrong.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatWidget;
