// BetSizingModule.js
// Responsible for determining optimal bet sizes using Kelly Criterion

class BetSizingModule {
  constructor(bankroll = 100000) {
    this.initialBankroll = bankroll;
    this.currentBankroll = bankroll;
    this.maxKellyPercentage = 0.05; // Cap Kelly at 5% of bankroll
    this.minBetSize = 0.5; // Minimum bet size in units
    this.maxBetSize = 5; // Maximum bet size in units
    this.unitSize = 1000; // 1 unit = $1,000
  }

  /**
   * Set current bankroll
   * @param {number} bankroll - Current bankroll amount
   */
  setBankroll(bankroll) {
    this.currentBankroll = bankroll;
  }

  /**
   * Calculate optimal bet size using Kelly Criterion
   * @param {Object} bet - Value bet object with EV
   * @returns {Object} Bet with sizing information
   */
  calculateBetSize(bet) {
    try {
      console.log(`Calculating bet size for ${bet.team || bet.selection} ${bet.marketType}`);
      
      // Extract win probability and odds
      const winProb = this.getWinProbability(bet);
      const decimalOdds = this.americanToDecimalOdds(bet.odds);
      
      // Calculate Kelly percentage
      // Kelly formula: f* = (p(b+1) - 1)/b where:
      // f* = fraction of bankroll to bet
      // p = probability of winning
      // b = decimal odds - 1 (the profit on a winning bet)
      const profit = decimalOdds - 1;
      const kellyPercentage = (winProb * (profit + 1) - 1) / profit;
      
      // Apply constraints
      const cappedKellyPercentage = Math.min(
        Math.max(0, kellyPercentage), 
        this.maxKellyPercentage
      );
      
      // Calculate units based on bankroll and unit size
      const kellyUnits = (cappedKellyPercentage * this.currentBankroll) / this.unitSize;
      
      // Apply min/max constraints and round to nearest 0.5
      const units = Math.min(
        Math.max(this.minBetSize, Math.round(kellyUnits * 2) / 2),
        this.maxBetSize
      );
      
      // Calculate stake and potential profit
      const stake = units * this.unitSize;
      const potentialProfit = stake * profit;
      const expectedProfit = potentialProfit * winProb - stake * (1 - winProb);
      
      // Add sizing information to bet
      return {
        ...bet,
        sizing: {
          kellyPercentage: cappedKellyPercentage,
          units,
          stake,
          potentialProfit,
          expectedProfit,
          roi: expectedProfit / stake
        }
      };
    } catch (error) {
      console.error('Error calculating bet size:', error);
      // Return bet with default sizing
      return {
        ...bet,
        sizing: {
          kellyPercentage: 0.01,
          units: 1,
          stake: this.unitSize,
          potentialProfit: this.unitSize * (this.americanToDecimalOdds(bet.odds) - 1),
          expectedProfit: bet.ev * this.unitSize,
          roi: bet.ev
        }
      };
    }
  }
  
  /**
   * Get win probability from bet object
   * @param {Object} bet - Value bet object
   * @returns {number} Win probability
   */
  getWinProbability(bet) {
    // If probability is directly available, use it
    if (bet.probability) {
      return bet.probability;
    }
    
    // Otherwise, derive from EV and odds
    const decimalOdds = this.americanToDecimalOdds(bet.odds);
    const impliedProb = 1 / decimalOdds;
    
    // Adjust implied probability by EV to get true probability
    // This is an approximation
    return impliedProb + bet.ev;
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
   * Apply bet sizing to a list of value bets
   * @param {Array} valueBets - List of value bets
   * @returns {Array} Bets with sizing information
   */
  applyBetSizing(valueBets) {
    try {
      console.log(`Applying bet sizing to ${valueBets.length} value bets...`);
      
      return valueBets.map(bet => this.calculateBetSize(bet));
    } catch (error) {
      console.error('Error applying bet sizing:', error);
      return valueBets;
    }
  }
  
  /**
   * Format bet for display
   * @param {Object} bet - Bet with sizing information
   * @returns {Object} Formatted bet for display
   */
  formatBetForDisplay(bet) {
    try {
      // Format market-specific details
      let pickDetails = '';
      let odds = '';
      
      if (bet.marketType === 'moneyline') {
        pickDetails = `${bet.team} ML`;
        odds = this.formatAmericanOdds(bet.odds);
      } else if (bet.marketType === 'spread') {
        pickDetails = `${bet.team} ${this.formatSpread(bet.line)}`;
        odds = this.formatAmericanOdds(bet.odds);
      } else if (bet.marketType === 'total') {
        pickDetails = `${bet.selection.toUpperCase()} ${bet.line}`;
        odds = this.formatAmericanOdds(bet.odds);
      }
      
      // Format time
      const gameTime = new Date(bet.startTime);
      const formattedTime = gameTime.toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        timeZoneName: 'short'
      });
      
      return {
        id: bet.id,
        sport: this.formatSport(bet.sport),
        matchup: `${bet.awayTeam} @ ${bet.homeTeam}`,
        pick: pickDetails,
        odds,
        units: bet.sizing.units.toFixed(1),
        stake: this.formatCurrency(bet.sizing.stake),
        potentialProfit: this.formatCurrency(bet.sizing.potentialProfit),
        expectedProfit: this.formatCurrency(bet.sizing.expectedProfit),
        roi: (bet.sizing.roi * 100).toFixed(1) + '%',
        confidence: bet.aiAnalysis ? bet.aiAnalysis.confidence : (bet.ev * 100).toFixed(1) + '%',
        analysis: bet.aiAnalysis ? bet.aiAnalysis.reasoning : '',
        gameTime: formattedTime
      };
    } catch (error) {
      console.error('Error formatting bet for display:', error);
      return bet;
    }
  }
  
  /**
   * Format American odds for display
   * @param {number} odds - American odds
   * @returns {string} Formatted odds
   */
  formatAmericanOdds(odds) {
    if (odds > 0) {
      return `+${odds}`;
    } else {
      return odds.toString();
    }
  }
  
  /**
   * Format spread for display
   * @param {number} spread - Spread value
   * @returns {string} Formatted spread
   */
  formatSpread(spread) {
    if (spread > 0) {
      return `+${spread}`;
    } else {
      return spread.toString();
    }
  }
  
  /**
   * Format sport key for display
   * @param {string} sportKey - Sport key
   * @returns {string} Formatted sport name
   */
  formatSport(sportKey) {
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
   * Format currency for display
   * @param {number} amount - Currency amount
   * @returns {string} Formatted currency
   */
  formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  }
}

module.exports = BetSizingModule;
