import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function SignIn() {
  const [isSignIn, setIsSignIn] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real implementation, this would connect to authentication API
    console.log('Form submitted:', { email, password, name: isSignIn ? '' : name });
    // Simulate successful login/signup
    alert(isSignIn ? 'Sign in successful!' : 'Account created successfully!');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Head>
        <title>{isSignIn ? 'Sign In' : 'Sign Up'} - Gary A.I</title>
        <meta name="description" content="Sign in to your Gary A.I account" />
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
              <Link href="/learn-more" className="text-gray-600 hover:text-blue-600 transition-colors">Learn More</Link>
            </nav>
            <div className="flex items-center space-x-4">
              <Link href="/pricing" className="hidden md:block text-gray-600 hover:text-blue-600 transition-colors">Pricing</Link>
              <Link href="/sign-in" className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition-colors">Sign In</Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="p-8">
              <div className="text-center mb-8">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                  {isSignIn ? 'Sign in to your account' : 'Create your account'}
                </h1>
                <p className="text-gray-600">
                  {isSignIn 
                    ? 'Enter your credentials to access your account' 
                    : 'Join thousands of bettors using Gary A.I'}
                </p>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {!isSignIn && (
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required={!isSignIn}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="John Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                )}
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                    Password
                  </label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder={isSignIn ? "Enter your password" : "Create a password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                
                {isSignIn && (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <input
                        id="remember-me"
                        name="remember-me"
                        type="checkbox"
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                      <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                        Remember me
                      </label>
                    </div>
                    <div className="text-sm">
                      <a href="#" className="font-medium text-blue-600 hover:text-blue-500">
                        Forgot your password?
                      </a>
                    </div>
                  </div>
                )}
                
                <div>
                  <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md font-medium transition-colors"
                  >
                    {isSignIn ? 'Sign In' : 'Create Account'}
                  </button>
                </div>
              </form>
              
              <div className="mt-6 text-center">
                <p className="text-sm text-gray-600">
                  {isSignIn ? "Don't have an account?" : "Already have an account?"}{' '}
                  <button
                    type="button"
                    className="font-medium text-blue-600 hover:text-blue-500"
                    onClick={() => setIsSignIn(!isSignIn)}
                  >
                    {isSignIn ? 'Sign up' : 'Sign in'}
                  </button>
                </p>
              </div>
              
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="text-center text-sm text-gray-600">
                  <p>By signing in or creating an account, you agree to our</p>
                  <p className="mt-1">
                    <Link href="/terms" className="font-medium text-blue-600 hover:text-blue-500">
                      Terms of Service
                    </Link>{' '}
                    and{' '}
                    <Link href="/privacy" className="font-medium text-blue-600 hover:text-blue-500">
                      Privacy Policy
                    </Link>
                  </p>
                </div>
              </div>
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
