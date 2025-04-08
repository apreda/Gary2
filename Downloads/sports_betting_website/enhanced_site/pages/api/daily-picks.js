// API endpoint for generating Gary's daily picks
import { SportsBettingAlgorithm } from '../../services/betting_algorithm';

export default async function handler(req, res) {
  try {
    // Initialize the algorithm with API keys
    const algorithm = new SportsBettingAlgorithm({
      oddsApiKey: process.env.ODDS_API_KEY || 'YOUR_ODDS_API_KEY',
      deepSeekApiKey: process.env.DEEPSEEK_API_KEY || 'sk-e152033b0df24da6ad23ae1f0eeb3c99',
      initialBankroll: 100000,
      pickCount: 3 // Changed from 5 to 3 picks as per requirements
    });

    // Generate recommendations
    const picks = await algorithm.generate_betting_recommendations();

    // Return the picks
    res.status(200).json({
      success: true,
      timestamp: new Date().toISOString(),
      picks,
      _source: 'algorithm'
    });
  } catch (error) {
    console.error('Error generating daily picks:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to generate picks',
      message: error.message
    });
  }
}
