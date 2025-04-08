import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function PickGenerator() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Head>
        <title>AI Pick Generator | Gary A.I</title>
      </Head>
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
              DeepSeek AI Pick Generator
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Generate AI-powered betting picks using advanced DeepSeek technology
            </p>
          </div>
          
          <div className="bg-gray-800 rounded-lg p-6 mb-8">
            <iframe 
              src="https://rdkrtoow.manus.space/pick-generator-standalone.html" 
              className="w-full min-h-screen border-0 rounded-lg"
              title="DeepSeek AI Pick Generator"
            ></iframe>
          </div>
          
          <div className="text-center mt-8">
            <Link href="/" className="text-blue-400 hover:text-blue-300 transition-colors">
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
