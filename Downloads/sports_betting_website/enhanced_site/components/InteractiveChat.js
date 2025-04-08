import React, { useState, useRef, useEffect } from 'react';
import GaryAvatar from './GaryAvatar';

const GARY_RESPONSES = {
  injury: [
    "Injuries? Everyone's got 'em. The real money's in knowing who can play through pain.",
    "This ain't ballet, kid. Unless it's a broken leg, I'm not changing my pick.",
    "I've got a buddy in the training room. He says it's nothing serious. Ride with me on this one."
  ],
  bankroll: [
    "My bankroll? Up 32% this month. The Wallet keeps getting fatter.",
    "Let's just say my bookie ain't happy with me lately.",
    "I've been printing money faster than the Fed. Next question."
  ],
  hotPick: [
    "I've got this Celtics game circled in red marker. They're covering tonight, book it.",
    "Yankees moneyline. My most confident play of the week.",
    "I'd bet my last cigar on the Under in this Lakers game. Defense shows up tonight."
  ],
  default: [
    "You wanna talk analytics? I've got a gut and a cigar, that's all I need.",
    "I was betting spreads while you were learning fractions.",
    "If you're scared, go bet on tennis.",
    "We don't fade winners. We ride 'til the wheels fall off.",
    "This is a 3-unit kinda night, kid."
  ]
};

const InteractiveChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { 
      id: 1, 
      text: "What can I help you with today, kid?", 
      sender: 'gary' 
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);
  
  // Auto-scroll to bottom of messages
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);
  
  const handleSendMessage = () => {
    if (!inputValue.trim()) return;
    
    // Add user message
    const newUserMessage = {
      id: messages.length + 1,
      text: inputValue,
      sender: 'user'
    };
    
    setMessages(prev => [...prev, newUserMessage]);
    setInputValue('');
    
    // Simulate Gary thinking
    setTimeout(() => {
      // Generate Gary's response based on message content
      let responseArray = GARY_RESPONSES.default;
      
      const lowerCaseInput = inputValue.toLowerCase();
      if (lowerCaseInput.includes('injury') || lowerCaseInput.includes('hurt') || lowerCaseInput.includes('injured')) {
        responseArray = GARY_RESPONSES.injury;
      } else if (lowerCaseInput.includes('bankroll') || lowerCaseInput.includes('money') || lowerCaseInput.includes('profit')) {
        responseArray = GARY_RESPONSES.bankroll;
      } else if (lowerCaseInput.includes('best pick') || lowerCaseInput.includes('hot pick') || lowerCaseInput.includes('confident')) {
        responseArray = GARY_RESPONSES.hotPick;
      }
      
      const garyResponse = responseArray[Math.floor(Math.random() * responseArray.length)];
      
      const newGaryMessage = {
        id: messages.length + 2,
        text: garyResponse,
        sender: 'gary'
      };
      
      setMessages(prev => [...prev, newGaryMessage]);
    }, 1000);
  };
  
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };
  
  const handleQuickPrompt = (prompt) => {
    setInputValue(prompt);
    // Focus the input
    document.getElementById('chat-input').focus();
  };
  
  return (
    <div className="fixed bottom-6 left-6 z-50">
      {/* Chat Button */}
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 rounded-full bg-gary-red text-gary-gold flex items-center justify-center shadow-lg hover:shadow-amber-500/20 transition-all duration-300 group"
          aria-label="Chat with Gary"
        >
          <GaryAvatar size="sm" withCigar={true} className="transform group-hover:scale-110 transition-transform duration-300" />
          <span className="absolute -top-10 left-0 bg-black text-gary-gold text-sm py-1 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap font-gary-quote">Chat with Gary</span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="w-80 sm:w-96 gary-card flex flex-col animate-fade-in h-[500px] max-h-[80vh]">
          {/* Chat Header */}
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
              aria-label="Close chat"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 p-4 bg-gray-900 overflow-y-auto">
            <div className="space-y-4">
              {messages.map((message) => (
                <div 
                  key={message.id} 
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {message.sender === 'gary' && (
                    <div className="mr-2 flex-shrink-0">
                      <GaryAvatar size="sm" withCigar={true} />
                    </div>
                  )}
                  <div 
                    className={`max-w-[80%] rounded-lg p-3 ${
                      message.sender === 'user' 
                        ? 'bg-gary-navy text-white' 
                        : 'bg-gary-red/20 border border-gary-red text-gary-gold'
                    }`}
                  >
                    <p className={message.sender === 'gary' ? 'font-gary-quote' : ''}>{message.text}</p>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          </div>
          
          {/* Quick Prompts */}
          <div className="p-2 bg-gray-800 border-t border-gary-gold/20 grid grid-cols-3 gap-2">
            <button 
              onClick={() => handleQuickPrompt("What do you think about this injury?")}
              className="text-xs bg-gary-navy hover:bg-gary-navy/80 text-gary-gold py-1 px-2 rounded"
            >
              Injury?
            </button>
            <button 
              onClick={() => handleQuickPrompt("How's your bankroll?")}
              className="text-xs bg-gary-navy hover:bg-gary-navy/80 text-gary-gold py-1 px-2 rounded"
            >
              Bankroll?
            </button>
            <button 
              onClick={() => handleQuickPrompt("Give me your hottest pick.")}
              className="text-xs bg-gary-navy hover:bg-gary-navy/80 text-gary-gold py-1 px-2 rounded"
            >
              Hot Pick?
            </button>
          </div>

          {/* Chat Input */}
          <div className="p-3 bg-gray-900 border-t border-gary-gold/20 flex">
            <input
              id="chat-input"
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask Gary something..."
              className="flex-1 bg-gray-800 border border-gary-gold/30 rounded-l-md px-3 py-2 text-white focus:outline-none focus:border-gary-gold"
            />
            <button
              onClick={handleSendMessage}
              className="bg-gary-gold text-gray-900 font-bold rounded-r-md px-4 hover:bg-amber-500 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default InteractiveChat;
