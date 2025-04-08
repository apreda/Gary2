// AIIntuitionModule.js
// Responsible for generating AI-powered insights and analysis

const DeepSeekClient = require('../DeepSeekClient').default;

class AIIntuitionModule {
  constructor(apiKey) {
    this.deepSeekClient = new DeepSeekClient(apiKey);
  }

  /**
   * Generate AI analysis for a potential bet
   * @param {Object} bet - Value bet object
   * @param {Object} eventData - Full event data
   * @returns {Promise<Object>} Enhanced bet with AI analysis
   */
  async generateAnalysis(bet, eventData) {
    try {
      console.log(`Generating AI analysis for ${bet.homeTeam} vs ${bet.awayTeam} - ${bet.marketType}`);
      
      // Prepare options for DeepSeek API
      const options = {
        sport: this.mapSportKey(bet.sport),
        betType: this.mapMarketType(bet.marketType),
        riskLevel: this.determineRiskLevel(bet.ev)
      };
      
      // Generate analysis using DeepSeek API
      const analysisJson = await this.deepSeekClient.generatePick(options);
      let analysis;
      
      try {
        analysis = JSON.parse(analysisJson);
      } catch (parseError) {
        console.error('Error parsing DeepSeek response:', parseError);
        // Create fallback analysis
        analysis = this.createFallbackAnalysis(bet);
      }
      
      // Enhance bet with AI analysis
      return {
        ...bet,
        aiAnalysis: {
          reasoning: analysis.analysis || 'Analysis not available',
          confidence: analysis.confidence || (bet.ev * 100).toFixed(1) + '%',
          recentTrend: analysis.recentTrend || 'Neutral',
          publicPercentage: analysis.publicPercentage || '50%',
          source: '_source' in analysis ? analysis._source : 'deepseek'
        }
      };
    } catch (error) {
      console.error('Error generating AI analysis:', error);
      // Return bet with fallback analysis
      return {
        ...bet,
        aiAnalysis: this.createFallbackAnalysis(bet)
      };
    }
  }
  
  /**
   * Create fallback analysis when AI generation fails
   * @param {Object} bet - Value bet object
   * @returns {Object} Fallback analysis
   */
  createFallbackAnalysis(bet) {
    const evPercentage = (bet.ev * 100).toFixed(1);
    
    let reasoning = `This ${bet.marketType} bet on ${bet.team || bet.selection} offers good value with an expected ROI of ${evPercentage}%. `;
    
    if (bet.marketType === 'moneyline') {
      reasoning += `The true win probability appears higher than what the odds suggest.`;
    } else if (bet.marketType === 'spread') {
      reasoning += `The spread of ${bet.line} points provides a favorable cushion based on team performance metrics.`;
    } else if (bet.marketType === 'total') {
      reasoning += `The total of ${bet.line} points appears ${bet.selection === 'over' ? 'too low' : 'too high'} based on scoring trends.`;
    }
    
    return {
      reasoning,
      confidence: evPercentage + '%',
      recentTrend: 'Neutral',
      publicPercentage: '50%',
      source: 'algorithm'
    };
  }
  
  /**
   * Map API sport key to user-friendly sport name
   * @param {string} sportKey - Sport key from API
   * @returns {string} User-friendly sport name
   */
  mapSportKey(sportKey) {
    const sportMap = {
      'basketball_nba': 'NBA',
      'basketball_ncaab': 'CBB',
      'football_nfl': 'NFL',
      'football_ncaaf': 'CFB',
      'baseball_mlb': 'MLB',
      'hockey_nhl': 'NHL',
      'mma_mixed_martial_arts': 'UFC',
      'soccer_epl': 'Soccer',
      'soccer_usa_mls': 'Soccer'
    };
    
    return sportMap[sportKey] || sportKey;
  }
  
  /**
   * Map market type to user-friendly bet type
   * @param {string} marketType - Market type
   * @returns {string} User-friendly bet type
   */
  mapMarketType(marketType) {
    const marketMap = {
      'moneyline': 'Moneyline',
      'spread': 'Spread',
      'total': 'Over/Under'
    };
    
    return marketMap[marketType] || marketType;
  }
  
  /**
   * Determine risk level based on expected value
   * @param {number} ev - Expected value
   * @returns {string} Risk level
   */
  determineRiskLevel(ev) {
    if (ev >= 0.1) {
      return 'Low'; // High EV = low risk
    } else if (ev >= 0.07) {
      return 'Medium';
    } else if (ev >= 0.05) {
      return 'High';
    } else {
      return 'Degen'; // Low EV = high risk
    }
  }
  
  /**
   * Validate or override algorithm picks based on AI insights
   * @param {Array} valueBets - Ranked value bets
   * @returns {Promise<Array>} Enhanced and potentially reordered bets
   */
  async enhanceAndValidatePicks(valueBets, eventData) {
    try {
      console.log(`Enhancing and validating ${valueBets.length} picks with AI insights...`);
      
      // Process top 10 bets (or fewer if less available)
      const topBets = valueBets.slice(0, 10);
      const enhancedBets = [];
      
      // Process bets sequentially to avoid overwhelming the API
      for (const bet of topBets) {
        const enhancedBet = await this.generateAnalysis(bet, eventData);
        enhancedBets.push(enhancedBet);
      }
      
      // Re-rank bets based on combined algorithm + AI assessment
      enhancedBets.sort((a, b) => {
        // Calculate combined score (70% algorithm, 30% AI confidence)
        const aScore = (a.ev * 0.7) + (parseFloat(a.aiAnalysis.confidence) / 100 * 0.3);
        const bScore = (b.ev * 0.7) + (parseFloat(b.aiAnalysis.confidence) / 100 * 0.3);
        return bScore - aScore;
      });
      
      console.log(`Enhanced and validated ${enhancedBets.length} picks with AI insights`);
      return enhancedBets;
    } catch (error) {
      console.error('Error enhancing and validating picks:', error);
      return valueBets; // Return original bets if enhancement fails
    }
  }
}

module.exports = AIIntuitionModule;
