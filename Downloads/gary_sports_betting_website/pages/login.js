import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useRouter } from 'next/router';
import Head from 'next/head';
import GaryAvatar from '../components/GaryAvatar';
import OptimizedSection from '../components/OptimizedSection';

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login, signup } = useAuth();
  const router = useRouter();
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      if (isLogin) {
        await login(email, password);
        router.push('/garys-picks');
      } else {
        if (!username) {
          throw new Error('Username is required');
        }
        await signup(username, email, password);
        router.push('/garys-picks');
      }
    } catch (err) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="min-h-screen bg-black text-white">
      <Head>
        <title>{isLogin ? 'Login' : 'Sign Up'} - Gary A.I</title>
        <meta name="description" content="Login to access Gary's premium picks" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto">
          <OptimizedSection animation="fade-in">
            <div className="flex items-center justify-center mb-6">
              <GaryAvatar size="lg" withCigar={true} className="mr-4" />
              <div>
                <h1 className="text-3xl md:text-4xl font-gary-heading text-gary-gold">
                  {isLogin ? 'LOGIN' : 'SIGN UP'}
                </h1>
                <p className="text-gary-gold/80 italic font-gary-quote">
                  {isLogin 
                    ? "Welcome back, sharp. Let's make some money." 
                    : "First time? Let's see if you've got what it takes."}
                </p>
              </div>
            </div>
          </OptimizedSection>
          
          <OptimizedSection animation="fade-in" delay={200}>
            <div className="bg-gray-900 border border-gary-gold/20 rounded-xl p-6">
              {error && (
                <div className="bg-gary-red/20 border border-gary-red/40 text-white p-3 rounded mb-4">
                  {error}
                </div>
              )}
              
              <form onSubmit={handleSubmit}>
                {!isLogin && (
                  <div className="mb-4">
                    <label className="block text-gary-gold mb-2" htmlFor="username">
                      Username
                    </label>
                    <input
                      id="username"
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full bg-gray-800 border border-gray-700 rounded p-3 text-white"
                      placeholder="Enter your username"
                      required
                    />
                  </div>
                )}
                
                <div className="mb-4">
                  <label className="block text-gary-gold mb-2" htmlFor="email">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-gray-800 border border-gray-700 rounded p-3 text-white"
                    placeholder="Enter your email"
                    required
                  />
                </div>
                
                <div className="mb-6">
                  <label className="block text-gary-gold mb-2" htmlFor="password">
                    Password
                  </label>
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-gray-800 border border-gray-700 rounded p-3 text-white"
                    placeholder="Enter your password"
                    required
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gary-gold hover:bg-gary-gold/80 text-black font-bold py-3 px-4 rounded transition-colors"
                >
                  {loading ? 'Loading...' : isLogin ? 'Login' : 'Sign Up'}
                </button>
              </form>
              
              <div className="mt-4 text-center">
                <button
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-gary-gold hover:text-gary-gold/80"
                >
                  {isLogin ? "Don't have an account? Sign up" : "Already have an account? Login"}
                </button>
              </div>
            </div>
          </OptimizedSection>
        </div>
      </main>
    </div>
  );
}
