// SportsBettingAlgorithm.js
// Main algorithm that orchestrates all modules to generate daily picks

const DataCollectionModule = require('./DataCollectionModule');
const ProbabilityEstimator = require('./ProbabilityEstimator');
const ValueAssessor = require('./ValueAssessor');
const AIIntuitionModule = require('./AIIntuitionModule');
const BetSizingModule = require('./BetSizingModule');
const GaryPersonalityModule = require('./GaryPersonalityModule');

class SportsBettingAlgorithm {
  constructor(config = {}) {
    // Initialize configuration with defaults
    this.config = {
      oddsApiKey: config.oddsApiKey || process.env.ODDS_API_KEY || 'YOUR_ODDS_API_KEY',
      deepSeekApiKey: config.deepSeekApiKey || process.env.DEEPSEEK_API_KEY || 'sk-e152033b0df24da6ad23ae1f0eeb3c99',
      initialBankroll: config.initialBankroll || 100000,
      pickCount: config.pickCount || 3, // Changed from 5 to 3 picks as per requirements
      ...config
    };
    
    // Initialize modules
    this.dataCollector = new DataCollectionModule(this.config.oddsApiKey);
    this.probabilityEstimator = new ProbabilityEstimator();
    this.valueAssessor = new ValueAssessor();
    this.aiIntuition = new AIIntuitionModule(this.config.deepSeekApiKey);
    this.betSizing = new BetSizingModule(this.config.initialBankroll);
    this.garyPersonality = new GaryPersonalityModule();
  }

  /**
   * Generate betting recommendations
   * @param {Object} options - Options for recommendation generation
   * @returns {Promise<Array>} Array of recommended bets
   */
  async generate_betting_recommendations(options = {}) {
    try {
      console.log('Generating betting recommendations...');
      
      // Step 1: Collect odds data
      console.log('Step 1: Collecting odds data...');
      const rawOddsData = await this.dataCollector.collectCurrentOdds();
      const transformedData = this.dataCollector.transformOddsForAnalysis(rawOddsData);
      
      // Step 2: Calculate probabilities for each event
      console.log('Step 2: Calculating probabilities...');
      const eventsWithProbabilities = [];
      
      for (const event of transformedData.events) {
        // Fetch historical data for teams (mock data for now)
        const homeTeamData = await this.dataCollector.fetchHistoricalData(event.homeTeam, event.sport);
        const awayTeamData = await this.dataCollector.fetchHistoricalData(event.awayTeam, event.sport);
        
        // Calculate win probabilities
        const winProbabilities = this.probabilityEstimator.calculateWinProbabilities(
          event, homeTeamData, awayTeamData
        );
        
        // Calculate spread probabilities if spread market exists
        let spreadProbabilities = null;
        if (event.markets.spread) {
          spreadProbabilities = this.probabilityEstimator.calculateSpreadProbabilities(
            event, winProbabilities
          );
        }
        
        // Calculate total probabilities if total market exists
        let totalProbabilities = null;
        if (event.markets.total) {
          totalProbabilities = this.probabilityEstimator.calculateTotalProbabilities(event);
        }
        
        // Add probabilities to event
        eventsWithProbabilities.push({
          ...event,
          probabilities: {
            winProbabilities,
            spreadProbabilities,
            totalProbabilities
          }
        });
      }
      
      // Step 3: Assess value for each event
      console.log('Step 3: Assessing value...');
      const assessedEvents = eventsWithProbabilities.map(event => 
        this.valueAssessor.assessEventValue(event, event.probabilities)
      );
      
      // Step 4: Rank value bets
      console.log('Step 4: Ranking value bets...');
      const rankedValueBets = this.valueAssessor.rankValueBets(assessedEvents);
      
      // Step 5: Enhance with AI intuition
      console.log('Step 5: Enhancing with AI intuition...');
      const enhancedBets = await this.aiIntuition.enhanceAndValidatePicks(
        rankedValueBets.slice(0, 10), // Process top 10 bets
        transformedData
      );
      
      // Step 6: Apply bet sizing
      console.log('Step 6: Applying bet sizing...');
      const sizedBets = this.betSizing.applyBetSizing(enhancedBets);
      
      // Step 7: Format for display
      console.log('Step 7: Formatting for display...');
      const formattedBets = sizedBets.map(bet => 
        this.betSizing.formatBetForDisplay(bet)
      );
      
      // Get top N picks
      const topPicks = formattedBets.slice(0, this.config.pickCount);
      console.log(`Generated ${topPicks.length} betting recommendations`);
      
      // Enhance picks with Gary's personality
      console.log('Step 8: Adding Gary\'s personality to picks...');
      const garyEnhancedPicks = this.garyPersonality.enhancePicksCollection(topPicks);
      
      return garyEnhancedPicks;
    } catch (error) {
      console.error('Error generating betting recommendations:', error);
      throw error;
    }
  }
  
  /**
   * Update wallet with bet results
   * @param {Object} bet - Bet object
   * @param {boolean} isWin - Whether the bet won
   * @param {Object} walletData - Current wallet data
   * @returns {Object} Updated wallet data
   */
  updateWalletWithResult(bet, isWin, walletData) {
    try {
      console.log(`Updating wallet for ${bet.pick} - ${isWin ? 'WIN' : 'LOSS'}`);
      
      // Parse units and calculate stake
      const units = parseFloat(bet.units);
      const stake = units * 1000; // 1 unit = $1,000
      
      // Calculate profit/loss
      let profitLoss = 0;
      if (isWin) {
        // For winning bets, calculate profit based on odds
        const odds = parseInt(bet.odds.replace(/[+\-]/g, ''));
        if (bet.odds.startsWith('+')) {
          profitLoss = stake * (odds / 100);
        } else {
          profitLoss = stake * (100 / odds);
        }
      } else {
        // For losing bets, loss is the stake
        profitLoss = -stake;
      }
      
      // Update wallet data
      const updatedWallet = {
        ...walletData,
        currentBalance: walletData.currentBalance + profitLoss,
        totalBets: walletData.totalBets + 1,
        wonBets: isWin ? walletData.wonBets + 1 : walletData.wonBets,
        lostBets: isWin ? walletData.lostBets : walletData.lostBets + 1,
        recentTransactions: [
          {
            id: Date.now(),
            type: isWin ? 'win' : 'loss',
            amount: profitLoss,
            description: bet.pick + ' ' + bet.odds,
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
          },
          ...walletData.recentTransactions.slice(0, 4) // Keep last 5 transactions
        ]
      };
      
      return updatedWallet;
    } catch (error) {
      console.error('Error updating wallet with result:', error);
      return walletData;
    }
  }
}

module.exports = SportsBettingAlgorithm;
