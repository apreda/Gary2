// DataCollectionModule.js
// Responsible for collecting odds data from various sources

const OddsService = require('../OddsService');

class DataCollectionModule {
  constructor(apiKey) {
    this.oddsService = new OddsService(apiKey);
    this.supportedSports = [
      'basketball_nba',
      'basketball_ncaab',
      'football_nfl',
      'baseball_mlb',
      'hockey_nhl',
      'mma_mixed_martial_arts',
      'soccer_epl',
      'soccer_usa_mls'
    ];
  }

  /**
   * Fetch current odds data for all supported sports
   * @returns {Promise<Object>} Collected odds data
   */
  async collectCurrentOdds() {
    try {
      console.log('Collecting current odds data for all supported sports...');
      const oddsData = await this.oddsService.getMultiSportOdds(
        this.supportedSports,
        'us',
        'h2h,spreads,totals'
      );
      
      console.log(`Successfully collected odds data for ${Object.keys(oddsData).length} sports`);
      return oddsData;
    } catch (error) {
      console.error('Error collecting current odds data:', error);
      throw error;
    }
  }

  /**
   * Transform raw odds data into a format suitable for analysis
   * @param {Object} rawOddsData - Raw odds data from API
   * @returns {Object} Transformed data for analysis
   */
  transformOddsForAnalysis(rawOddsData) {
    try {
      console.log('Transforming odds data for analysis...');
      
      // Initialize result structure
      const result = {
        events: [],
        sportsSummary: {}
      };
      
      // Process each sport
      Object.keys(rawOddsData).forEach(sportKey => {
        const events = rawOddsData[sportKey];
        if (!events || events.length === 0) return;
        
        // Initialize sport summary if not exists
        if (!result.sportsSummary[sportKey]) {
          result.sportsSummary[sportKey] = {
            eventCount: 0,
            markets: {
              moneyline: 0,
              spread: 0,
              total: 0
            }
          };
        }
        
        // Process each event
        events.forEach(event => {
          // Skip events without bookmakers
          if (!event.bookmakers || event.bookmakers.length === 0) return;
          
          const transformedEvent = this.transformEventForAnalysis(event, sportKey);
          if (transformedEvent) {
            result.events.push(transformedEvent);
            result.sportsSummary[sportKey].eventCount++;
            
            // Update market counts
            if (transformedEvent.markets.moneyline) result.sportsSummary[sportKey].markets.moneyline++;
            if (transformedEvent.markets.spread) result.sportsSummary[sportKey].markets.spread++;
            if (transformedEvent.markets.total) result.sportsSummary[sportKey].markets.total++;
          }
        });
      });
      
      console.log(`Transformed ${result.events.length} events for analysis`);
      return result;
    } catch (error) {
      console.error('Error transforming odds data for analysis:', error);
      throw error;
    }
  }
  
  /**
   * Transform a single event for analysis
   * @param {Object} event - Event from The Odds API
   * @param {string} sportKey - Sport key
   * @returns {Object} Transformed event
   */
  transformEventForAnalysis(event, sportKey) {
    try {
      // Use first bookmaker for simplicity
      const bookmaker = event.bookmakers[0];
      
      // Initialize markets
      const markets = {
        moneyline: null,
        spread: null,
        total: null
      };
      
      // Process markets
      bookmaker.markets.forEach(market => {
        if (market.key === 'h2h') {
          // Moneyline market
          const homeOutcome = market.outcomes.find(o => o.name === event.home_team);
          const awayOutcome = market.outcomes.find(o => o.name === event.away_team);
          const drawOutcome = market.outcomes.find(o => o.name === 'Draw');
          
          if (homeOutcome && awayOutcome) {
            markets.moneyline = {
              homeOdds: homeOutcome.price,
              awayOdds: awayOutcome.price,
              drawOdds: drawOutcome ? drawOutcome.price : null,
              homeImpliedProb: this.oddsToImpliedProbability(homeOutcome.price),
              awayImpliedProb: this.oddsToImpliedProbability(awayOutcome.price),
              drawImpliedProb: drawOutcome ? this.oddsToImpliedProbability(drawOutcome.price) : 0
            };
          }
        } else if (market.key === 'spreads') {
          // Spread market
          const homeOutcome = market.outcomes.find(o => o.name === event.home_team);
          const awayOutcome = market.outcomes.find(o => o.name === event.away_team);
          
          if (homeOutcome && awayOutcome) {
            markets.spread = {
              homeSpread: homeOutcome.point,
              awaySpread: awayOutcome.point,
              homeOdds: homeOutcome.price,
              awayOdds: awayOutcome.price,
              homeImpliedProb: this.oddsToImpliedProbability(homeOutcome.price),
              awayImpliedProb: this.oddsToImpliedProbability(awayOutcome.price)
            };
          }
        } else if (market.key === 'totals') {
          // Total market
          const overOutcome = market.outcomes.find(o => o.name === 'Over');
          const underOutcome = market.outcomes.find(o => o.name === 'Under');
          
          if (overOutcome && underOutcome) {
            markets.total = {
              total: overOutcome.point,
              overOdds: overOutcome.price,
              underOdds: underOutcome.price,
              overImpliedProb: this.oddsToImpliedProbability(overOutcome.price),
              underImpliedProb: this.oddsToImpliedProbability(underOutcome.price)
            };
          }
        }
      });
      
      // Return transformed event
      return {
        id: event.id,
        sport: sportKey,
        startTime: event.commence_time,
        homeTeam: event.home_team,
        awayTeam: event.away_team,
        markets
      };
    } catch (error) {
      console.error('Error transforming event for analysis:', error);
      return null;
    }
  }
  
  /**
   * Convert American odds to implied probability
   * @param {number} odds - American odds
   * @returns {number} Implied probability (0-1)
   */
  oddsToImpliedProbability(odds) {
    if (odds > 0) {
      // Positive odds (underdog)
      return 100 / (odds + 100);
    } else {
      // Negative odds (favorite)
      return Math.abs(odds) / (Math.abs(odds) + 100);
    }
  }
  
  /**
   * Fetch historical data for a specific team or matchup
   * @param {string} team - Team name
   * @param {string} sport - Sport key
   * @returns {Promise<Object>} Historical data
   */
  async fetchHistoricalData(team, sport) {
    // This would typically connect to a database or external API
    // For now, we'll return mock historical data
    console.log(`Fetching historical data for ${team} in ${sport}...`);
    
    return {
      team,
      sport,
      recentForm: {
        last10Games: {
          wins: 6,
          losses: 4,
          pointsFor: 105.3,
          pointsAgainst: 98.7
        },
        homeAway: {
          home: {
            wins: 20,
            losses: 10
          },
          away: {
            wins: 15,
            losses: 15
          }
        }
      },
      vsOpponent: {
        wins: 7,
        losses: 3,
        averageMargin: 5.2
      }
    };
  }
}

module.exports = DataCollectionModule;
