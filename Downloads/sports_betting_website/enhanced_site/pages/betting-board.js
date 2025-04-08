import React, { useEffect } from 'react';
import Head from 'next/head';

export default function BettingBoard() {
  useEffect(() => {
    // This component is just a wrapper for the standalone betting board
  }, []);

  return (
    <>
      <Head>
        <title>Betting Board | Gary A.I</title>
      </Head>
      <div className="betting-board-wrapper">
        <iframe 
          src="https://rdkrtoow.manus.space/betting-board.html" 
          style={{
            width: '100%',
            height: 'calc(100vh - 80px)', // Adjust for header height
            border: 'none',
            overflow: 'hidden'
          }}
          title="Gary A.I Betting Board"
        />
      </div>
    </>
  );
}
