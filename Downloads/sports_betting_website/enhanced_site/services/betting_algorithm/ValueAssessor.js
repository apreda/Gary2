// ValueAssessor.js
// Responsible for calculating expected value and identifying value bets

class ValueAssessor {
  constructor() {
    // Threshold for considering a bet as "value"
    this.VALUE_THRESHOLD = 0.03; // 3% edge
    this.HIGH_VALUE_THRESHOLD = 0.07; // 7% edge for high value bets
  }

  /**
   * Calculate expected value for a bet
   * @param {number} odds - American odds
   * @param {number} trueProb - True probability (0-1)
   * @returns {number} Expected value (as a decimal)
   */
  calculateEV(odds, trueProb) {
    try {
      // Convert American odds to decimal odds
      const decimalOdds = this.americanToDecimalOdds(odds);
      
      // Calculate EV: (probability * (potential profit)) - (1 - probability)
      const ev = (trueProb * (decimalOdds - 1)) - (1 - trueProb);
      
      return ev;
    } catch (error) {
      console.error('Error calculating EV:', error);
      return 0;
    }
  }
  
  /**
   * Convert American odds to decimal odds
   * @param {number} americanOdds - American odds
   * @returns {number} Decimal odds
   */
  americanToDecimalOdds(americanOdds) {
    if (americanOdds > 0) {
      return 1 + (americanOdds / 100);
    } else {
      return 1 + (100 / Math.abs(americanOdds));
    }
  }
  
  /**
   * Assess value for all markets in an event
   * @param {Object} event - Event data with odds
   * @param {Object} probabilities - Calculated probabilities
   * @returns {Object} Value assessment for all markets
   */
  assessEventValue(event, probabilities) {
    try {
      console.log(`Assessing value for ${event.homeTeam} vs ${event.awayTeam}`);
      
      const result = {
        id: event.id,
        homeTeam: event.homeTeam,
        awayTeam: event.awayTeam,
        startTime: event.startTime,
        sport: event.sport,
        markets: {}
      };
      
      // Assess moneyline value
      if (event.markets.moneyline && probabilities.winProbabilities) {
        result.markets.moneyline = this.assessMoneylineValue(
          event.markets.moneyline,
          probabilities.winProbabilities.blended
        );
      }
      
      // Assess spread value
      if (event.markets.spread && probabilities.spreadProbabilities) {
        result.markets.spread = this.assessSpreadValue(
          event.markets.spread,
          probabilities.spreadProbabilities
        );
      }
      
      // Assess total value
      if (event.markets.total && probabilities.totalProbabilities) {
        result.markets.total = this.assessTotalValue(
          event.markets.total,
          probabilities.totalProbabilities
        );
      }
      
      return result;
    } catch (error) {
      console.error('Error assessing event value:', error);
      return {
        id: event.id,
        homeTeam: event.homeTeam,
        awayTeam: event.awayTeam,
        startTime: event.startTime,
        sport: event.sport,
        markets: {}
      };
    }
  }
  
  /**
   * Assess value for moneyline bets
   * @param {Object} market - Moneyline market data
   * @param {Object} probabilities - Win probabilities
   * @returns {Object} Value assessment for moneyline
   */
  assessMoneylineValue(market, probabilities) {
    const homeEV = this.calculateEV(market.homeOdds, probabilities.homeWin);
    const awayEV = this.calculateEV(market.awayOdds, probabilities.awayWin);
    let drawEV = 0;
    
    if (market.drawOdds && probabilities.draw > 0) {
      drawEV = this.calculateEV(market.drawOdds, probabilities.draw);
    }
    
    // Determine best bet
    let bestBet = null;
    let bestEV = 0;
    
    if (homeEV > this.VALUE_THRESHOLD && homeEV >= awayEV && homeEV >= drawEV) {
      bestBet = 'home';
      bestEV = homeEV;
    } else if (awayEV > this.VALUE_THRESHOLD && awayEV >= homeEV && awayEV >= drawEV) {
      bestBet = 'away';
      bestEV = awayEV;
    } else if (drawEV > this.VALUE_THRESHOLD && drawEV >= homeEV && drawEV >= awayEV) {
      bestBet = 'draw';
      bestEV = drawEV;
    }
    
    return {
      homeEV,
      awayEV,
      drawEV,
      bestBet,
      bestEV,
      isValue: bestEV > this.VALUE_THRESHOLD,
      isHighValue: bestEV > this.HIGH_VALUE_THRESHOLD
    };
  }
  
  /**
   * Assess value for spread bets
   * @param {Object} market - Spread market data
   * @param {Object} probabilities - Spread probabilities
   * @returns {Object} Value assessment for spread
   */
  assessSpreadValue(market, probabilities) {
    const homeEV = this.calculateEV(market.homeOdds, probabilities.homeSpreadCover);
    const awayEV = this.calculateEV(market.awayOdds, probabilities.awaySpreadCover);
    
    // Determine best bet
    let bestBet = null;
    let bestEV = 0;
    
    if (homeEV > this.VALUE_THRESHOLD && homeEV >= awayEV) {
      bestBet = 'home';
      bestEV = homeEV;
    } else if (awayEV > this.VALUE_THRESHOLD && awayEV >= homeEV) {
      bestBet = 'away';
      bestEV = awayEV;
    }
    
    return {
      homeEV,
      awayEV,
      bestBet,
      bestEV,
      homeSpread: market.homeSpread,
      awaySpread: market.awaySpread,
      isValue: bestEV > this.VALUE_THRESHOLD,
      isHighValue: bestEV > this.HIGH_VALUE_THRESHOLD
    };
  }
  
  /**
   * Assess value for total bets
   * @param {Object} market - Total market data
   * @param {Object} probabilities - Total probabilities
   * @returns {Object} Value assessment for total
   */
  assessTotalValue(market, probabilities) {
    const overEV = this.calculateEV(market.overOdds, probabilities.over);
    const underEV = this.calculateEV(market.underOdds, probabilities.under);
    
    // Determine best bet
    let bestBet = null;
    let bestEV = 0;
    
    if (overEV > this.VALUE_THRESHOLD && overEV >= underEV) {
      bestBet = 'over';
      bestEV = overEV;
    } else if (underEV > this.VALUE_THRESHOLD && underEV >= overEV) {
      bestBet = 'under';
      bestEV = underEV;
    }
    
    return {
      overEV,
      underEV,
      bestBet,
      bestEV,
      total: market.total,
      isValue: bestEV > this.VALUE_THRESHOLD,
      isHighValue: bestEV > this.HIGH_VALUE_THRESHOLD
    };
  }
  
  /**
   * Rank value bets across all events and markets
   * @param {Array} assessedEvents - Array of events with value assessments
   * @returns {Array} Ranked list of value bets
   */
  rankValueBets(assessedEvents) {
    try {
      console.log('Ranking value bets across all events...');
      
      const valueBets = [];
      
      // Extract all value bets from assessed events
      assessedEvents.forEach(event => {
        // Check moneyline
        if (event.markets.moneyline && event.markets.moneyline.isValue) {
          valueBets.push(this.createValueBetObject(event, 'moneyline', event.markets.moneyline));
        }
        
        // Check spread
        if (event.markets.spread && event.markets.spread.isValue) {
          valueBets.push(this.createValueBetObject(event, 'spread', event.markets.spread));
        }
        
        // Check total
        if (event.markets.total && event.markets.total.isValue) {
          valueBets.push(this.createValueBetObject(event, 'total', event.markets.total));
        }
      });
      
      // Sort by expected value (descending)
      valueBets.sort((a, b) => b.ev - a.ev);
      
      console.log(`Found ${valueBets.length} value bets`);
      return valueBets;
    } catch (error) {
      console.error('Error ranking value bets:', error);
      return [];
    }
  }
  
  /**
   * Create a value bet object for ranking
   * @param {Object} event - Event data
   * @param {string} marketType - Market type (moneyline, spread, total)
   * @param {Object} marketAssessment - Value assessment for the market
   * @returns {Object} Value bet object
   */
  createValueBetObject(event, marketType, marketAssessment) {
    const bet = {
      id: `${event.id}-${marketType}-${marketAssessment.bestBet}`,
      eventId: event.id,
      sport: event.sport,
      homeTeam: event.homeTeam,
      awayTeam: event.awayTeam,
      startTime: event.startTime,
      marketType,
      selection: marketAssessment.bestBet,
      ev: marketAssessment.bestEV,
      isHighValue: marketAssessment.isHighValue
    };
    
    // Add market-specific details
    if (marketType === 'moneyline') {
      if (bet.selection === 'home') {
        bet.team = event.homeTeam;
        bet.odds = event.markets.moneyline.homeOdds;
        bet.probability = marketAssessment.homeEV / (marketAssessment.homeEV + 1);
      } else if (bet.selection === 'away') {
        bet.team = event.awayTeam;
        bet.odds = event.markets.moneyline.awayOdds;
        bet.probability = marketAssessment.awayEV / (marketAssessment.awayEV + 1);
      } else {
        bet.team = 'Draw';
        bet.odds = event.markets.moneyline.drawOdds;
        bet.probability = marketAssessment.drawEV / (marketAssessment.drawEV + 1);
      }
      bet.line = null;
    } else if (marketType === 'spread') {
      if (bet.selection === 'home') {
        bet.team = event.homeTeam;
        bet.odds = event.markets.spread.homeOdds;
        bet.line = event.markets.spread.homeSpread;
      } else {
        bet.team = event.awayTeam;
        bet.odds = event.markets.spread.awayOdds;
        bet.line = event.markets.spread.awaySpread;
      }
    } else if (marketType === 'total') {
      bet.team = null;
      bet.line = event.markets.total.total;
      if (bet.selection === 'over') {
        bet.odds = event.markets.total.overOdds;
      } else {
        bet.odds = event.markets.total.underOdds;
      }
    }
    
    return bet;
  }
}

module.exports = ValueAssessor;
