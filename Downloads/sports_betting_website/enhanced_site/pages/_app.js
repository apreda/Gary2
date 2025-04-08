// Import CSS files
import '../styles/gary-theme.css';
import '../styles/animations.css';

import { useEffect } from 'react';
import { useRouter } from 'next/router';
import '../styles/globals.css';
import { AuthProvider } from '../contexts/AuthContext';
import Navigation from '../components/Navigation';
import ChatWidget from '../components/ChatWidget';

function MyApp({ Component, pageProps }) {
  const router = useRouter();
  
  // Add Google Fonts for Gary's typography
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Permanent+Marker&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    
    return () => {
      document.head.removeChild(link);
    };
  }, []);
  
  return (
    <AuthProvider>
      <>
        <Navigation />
        <Component {...pageProps} />
        <ChatWidget />
      </>
    </AuthProvider>
  );
}

export default MyApp;
