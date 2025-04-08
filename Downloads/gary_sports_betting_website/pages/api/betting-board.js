// API configuration for Next.js
const OddsService = require('../../services/OddsService');

// Initialize the odds service with API key
const oddsService = new OddsService('e1c49b807e5acb03b5dd81e53de4a6aa');

export default async function handler(req, res) {
  const { method } = req;

  // Only allow GET requests
  if (method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // List of sports to fetch
    const sportsList = [
      'basketball_nba',
      'basketball_ncaab',
      'football_nfl',
      'football_ncaaf',
      'baseball_mlb',
      'hockey_nhl',
      'mma_mixed_martial_arts',
      'soccer_epl',
      'soccer_usa_mls'
    ];
    
    // Fetch odds for all sports
    const oddsData = await oddsService.getMultiSportOdds(
      sportsList,
      'us',
      'h2h,spreads,totals'
    );
    
    // Transform data to betting board format
    const boardData = oddsService.transformApiDataToBoardFormat(oddsData);
    
    res.status(200).json(boardData);
  } catch (error) {
    console.error('Error fetching betting board data:', error);
    res.status(500).json({ error: 'Failed to fetch betting board data' });
  }
}
