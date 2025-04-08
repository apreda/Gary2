// ProbabilityEstimator.js
// Responsible for calculating true win probabilities based on data

class ProbabilityEstimator {
  constructor() {
    // Constants for probability adjustments
    this.HOME_ADVANTAGE = 0.05; // 5% advantage for home teams
    this.RECENCY_WEIGHT = 0.7; // Weight for recent performance vs historical
    this.MARKET_EFFICIENCY = 0.85; // How efficient we believe the market is (0-1)
  }

  /**
   * Calculate true win probabilities for an event
   * @param {Object} event - Event data with odds
   * @param {Object} homeTeamData - Historical data for home team
   * @param {Object} awayTeamData - Historical data for away team
   * @returns {Object} Calculated probabilities
   */
  calculateWinProbabilities(event, homeTeamData, awayTeamData) {
    try {
      console.log(`Calculating win probabilities for ${event.homeTeam} vs ${event.awayTeam}`);
      
      // Get market implied probabilities
      const marketProbs = this.getMarketImpliedProbabilities(event);
      
      // Calculate model-based probabilities
      const modelProbs = this.calculateModelProbabilities(homeTeamData, awayTeamData);
      
      // Blend market and model probabilities
      const blendedProbs = this.blendProbabilities(marketProbs, modelProbs);
      
      return {
        market: marketProbs,
        model: modelProbs,
        blended: blendedProbs
      };
    } catch (error) {
      console.error('Error calculating win probabilities:', error);
      // Return market probabilities as fallback
      return {
        market: this.getMarketImpliedProbabilities(event),
        model: null,
        blended: this.getMarketImpliedProbabilities(event)
      };
    }
  }
  
  /**
   * Get market implied probabilities from event odds
   * @param {Object} event - Event data with odds
   * @returns {Object} Market implied probabilities
   */
  getMarketImpliedProbabilities(event) {
    const result = {
      homeWin: 0.5,
      awayWin: 0.5,
      draw: 0
    };
    
    // Use moneyline odds if available
    if (event.markets.moneyline) {
      result.homeWin = event.markets.moneyline.homeImpliedProb;
      result.awayWin = event.markets.moneyline.awayImpliedProb;
      result.draw = event.markets.moneyline.drawImpliedProb || 0;
      
      // Normalize to ensure they sum to 1
      const total = result.homeWin + result.awayWin + result.draw;
      if (total > 0) {
        result.homeWin /= total;
        result.awayWin /= total;
        result.draw /= total;
      }
    } 
    // If no moneyline, use spread odds
    else if (event.markets.spread) {
      // Convert spread to win probability using a simple model
      const spreadPoints = event.markets.spread.homeSpread;
      // Each point on the spread is roughly worth 4% win probability
      const spreadProb = 0.5 - (spreadPoints * 0.04);
      
      result.homeWin = Math.max(0.05, Math.min(0.95, spreadProb));
      result.awayWin = 1 - result.homeWin;
    }
    
    return result;
  }
  
  /**
   * Calculate model-based probabilities using team data
   * @param {Object} homeTeamData - Historical data for home team
   * @param {Object} awayTeamData - Historical data for away team
   * @returns {Object} Model-based probabilities
   */
  calculateModelProbabilities(homeTeamData, awayTeamData) {
    // If no team data, return default probabilities
    if (!homeTeamData || !awayTeamData) {
      return {
        homeWin: 0.5 + this.HOME_ADVANTAGE,
        awayWin: 0.5 - this.HOME_ADVANTAGE,
        draw: 0
      };
    }
    
    // Calculate base win rates
    const homeWinRate = homeTeamData.recentForm.last10Games.wins / 10;
    const awayWinRate = awayTeamData.recentForm.last10Games.wins / 10;
    
    // Calculate head-to-head advantage
    const h2hGames = homeTeamData.vsOpponent.wins + homeTeamData.vsOpponent.losses;
    const h2hWinRate = h2hGames > 0 ? homeTeamData.vsOpponent.wins / h2hGames : 0.5;
    
    // Calculate home/away advantage
    const homeGames = homeTeamData.recentForm.homeAway.home.wins + homeTeamData.recentForm.homeAway.home.losses;
    const awayGames = awayTeamData.recentForm.homeAway.away.wins + awayTeamData.recentForm.homeAway.away.losses;
    
    const homeAdvantage = homeGames > 0 ? 
      homeTeamData.recentForm.homeAway.home.wins / homeGames - 0.5 : 
      this.HOME_ADVANTAGE;
      
    const awayDisadvantage = awayGames > 0 ? 
      0.5 - awayTeamData.recentForm.homeAway.away.wins / awayGames : 
      this.HOME_ADVANTAGE;
    
    // Combine factors
    let homeWinProb = 0.5 + 
      (homeWinRate - 0.5) * 0.3 + // Recent form
      (0.5 - awayWinRate) * 0.3 + // Opponent recent form
      (h2hWinRate - 0.5) * 0.2 + // Head-to-head
      homeAdvantage * 0.1 + // Home advantage
      awayDisadvantage * 0.1; // Away disadvantage
    
    // Ensure probability is between 0.05 and 0.95
    homeWinProb = Math.max(0.05, Math.min(0.95, homeWinProb));
    
    return {
      homeWin: homeWinProb,
      awayWin: 1 - homeWinProb,
      draw: 0 // Our simple model doesn't account for draws
    };
  }
  
  /**
   * Blend market and model probabilities
   * @param {Object} marketProbs - Market implied probabilities
   * @param {Object} modelProbs - Model-based probabilities
   * @returns {Object} Blended probabilities
   */
  blendProbabilities(marketProbs, modelProbs) {
    // If no model probabilities, return market probabilities
    if (!modelProbs) return marketProbs;
    
    // Blend using market efficiency weight
    const homeWin = (marketProbs.homeWin * this.MARKET_EFFICIENCY) + 
                    (modelProbs.homeWin * (1 - this.MARKET_EFFICIENCY));
    
    const awayWin = (marketProbs.awayWin * this.MARKET_EFFICIENCY) + 
                    (modelProbs.awayWin * (1 - this.MARKET_EFFICIENCY));
    
    const draw = (marketProbs.draw * this.MARKET_EFFICIENCY) + 
                 (modelProbs.draw * (1 - this.MARKET_EFFICIENCY));
    
    // Normalize to ensure they sum to 1
    const total = homeWin + awayWin + draw;
    
    return {
      homeWin: homeWin / total,
      awayWin: awayWin / total,
      draw: draw / total
    };
  }
  
  /**
   * Calculate spread probabilities
   * @param {Object} event - Event data with odds
   * @param {Object} winProbabilities - Win probabilities
   * @returns {Object} Spread probabilities
   */
  calculateSpreadProbabilities(event, winProbabilities) {
    if (!event.markets.spread) return null;
    
    const homeSpread = event.markets.spread.homeSpread;
    const marketProb = event.markets.spread.homeImpliedProb;
    
    // Adjust win probability based on spread
    // Each point is worth roughly 4% win probability
    const spreadAdjustment = homeSpread * 0.04;
    const modelProb = winProbabilities.blended.homeWin + spreadAdjustment;
    
    // Blend market and model
    const blendedProb = (marketProb * this.MARKET_EFFICIENCY) + 
                         (modelProb * (1 - this.MARKET_EFFICIENCY));
    
    return {
      homeSpreadCover: Math.max(0.05, Math.min(0.95, blendedProb)),
      awaySpreadCover: 1 - Math.max(0.05, Math.min(0.95, blendedProb))
    };
  }
  
  /**
   * Calculate total probabilities
   * @param {Object} event - Event data with odds
   * @returns {Object} Total probabilities
   */
  calculateTotalProbabilities(event) {
    if (!event.markets.total) return null;
    
    const total = event.markets.total.total;
    const overMarketProb = event.markets.total.overImpliedProb;
    const underMarketProb = event.markets.total.underImpliedProb;
    
    // For now, we'll just use market probabilities for totals
    // A more sophisticated model would analyze team scoring patterns
    return {
      over: overMarketProb,
      under: underMarketProb,
      total
    };
  }
}

module.exports = ProbabilityEstimator;
