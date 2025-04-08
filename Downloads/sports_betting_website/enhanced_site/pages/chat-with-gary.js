import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function ChatWithGary() {
  // Redirect to the new Pick Generator page
  React.useEffect(() => {
    window.location.href = '/pick-generator';
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white flex items-center justify-center">
      <Head>
        <title>Redirecting... - Gary A.I</title>
        <meta name="description" content="Redirecting to Gary's Pick Generator" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="text-center">
        <h1 className="text-3xl font-bold mb-4">Redirecting to Gary's Pick Generator...</h1>
        <p className="mb-6">If you are not redirected automatically, please click the button below.</p>
        <Link href="/pick-generator">
          <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-2 px-6 rounded-md transition-colors">
            Go to Pick Generator
          </button>
        </Link>
      </div>
    </div>
  );
}
