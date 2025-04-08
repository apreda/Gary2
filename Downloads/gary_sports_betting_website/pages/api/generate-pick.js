// API handler for DeepSeek-powered picks generation with enhanced error handling
import DeepSeekClient from '../../services/DeepSeekClient';
import { getMockPick } from '../../services/MockPicksData';

// Real DeepSeek API key provided by the user
const DEEPSEEK_API_KEY = 'sk-e152033b0df24da6ad23ae1f0eeb3c99';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { sport, betType, riskLevel } = req.body;
    
    if (!sport || !betType || !riskLevel) {
      return res.status(400).json({ 
        error: 'Missing required parameters',
        details: {
          sport: sport ? 'valid' : 'missing',
          betType: betType ? 'valid' : 'missing',
          riskLevel: riskLevel ? 'valid' : 'missing'
        }
      });
    }

    // Validate sport
    const validSports = ['NBA', 'MLB', 'NFL', 'NHL', 'UFC', 'Soccer', 'CBB', 'Golf'];
    if (!validSports.includes(sport)) {
      return res.status(400).json({ 
        error: 'Invalid sport parameter',
        validOptions: validSports
      });
    }

    // Validate bet type
    const validBetTypes = ['Spread', 'Moneyline', 'Over/Under', 'Player Prop', 'Game Prop', 'Parlay'];
    if (!validBetTypes.includes(betType)) {
      return res.status(400).json({ 
        error: 'Invalid betType parameter',
        validOptions: validBetTypes
      });
    }

    // Validate risk level
    const validRiskLevels = ['Low', 'Medium', 'High', 'Degen'];
    if (!validRiskLevels.includes(riskLevel)) {
      return res.status(400).json({ 
        error: 'Invalid riskLevel parameter',
        validOptions: validRiskLevels
      });
    }

    const deepseekClient = new DeepSeekClient(DEEPSEEK_API_KEY);
    
    try {
      // Set a timeout for the entire operation
      const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => reject(new Error('Operation timed out after 20 seconds')), 20000);
      });
      
      // Attempt to generate pick using DeepSeek API with timeout
      const pickPromise = deepseekClient.generatePick({
        sport,
        betType,
        riskLevel
      });
      
      // Race between the API call and the timeout
      const pickData = await Promise.race([pickPromise, timeoutPromise]);

      // Parse the JSON string response from DeepSeek
      let parsedPick;
      try {
        parsedPick = typeof pickData === 'string' ? JSON.parse(pickData) : pickData;
      } catch (parseError) {
        console.error('Error parsing DeepSeek response:', parseError);
        throw new Error('Invalid response format from DeepSeek API');
      }
      
      // Validate the response has required fields
      const requiredFields = ['matchup', 'pick', 'odds', 'confidence', 'analysis'];
      const missingFields = requiredFields.filter(field => !parsedPick[field]);
      
      if (missingFields.length > 0) {
        console.error('DeepSeek response missing required fields:', missingFields);
        throw new Error(`DeepSeek response missing required fields: ${missingFields.join(', ')}`);
      }
      
      return res.status(200).json({
        ...parsedPick,
        _source: 'deepseek',
        _generated: new Date().toISOString()
      });
    } catch (apiError) {
      console.error('DeepSeek API error, falling back to mock data:', apiError);
      
      // Fallback to mock data if API fails
      const mockPick = getMockPick(sport, betType, riskLevel);
      return res.status(200).json({
        ...mockPick,
        _source: 'mock', // Add indicator that this is mock data
        _error: apiError.message,
        _generated: new Date().toISOString()
      });
    }
  } catch (error) {
    console.error('Error generating pick:', error);
    return res.status(500).json({ 
      error: 'Failed to generate pick', 
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
}
