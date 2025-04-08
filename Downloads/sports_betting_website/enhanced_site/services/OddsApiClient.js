// The Odds API Client
const axios = require('axios');

class OddsApiClient {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.baseUrl = 'https://api.the-odds-api.com/v4';
  }

  /**
   * Get sports list
   * @returns {Promise<Array>} List of available sports
   */
  async getSports() {
    try {
      const response = await axios.get(`${this.baseUrl}/sports`, {
        params: {
          apiKey: this.apiKey
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching sports:', error);
      throw error;
    }
  }

  /**
   * Get odds for a specific sport
   * @param {string} sport - Sport key (e.g., 'basketball_nba')
   * @param {string} regions - Regions for odds (e.g., 'us')
   * @param {string} markets - Markets to retrieve (e.g., 'h2h,spreads,totals')
   * @param {string} oddsFormat - Format for odds (e.g., 'american')
   * @param {string} dateFormat - Format for dates (e.g., 'iso')
   * @returns {Promise<Array>} List of events with odds
   */
  async getOdds(sport, regions = 'us', markets = 'h2h,spreads,totals', oddsFormat = 'american', dateFormat = 'iso') {
    try {
      const response = await axios.get(`${this.baseUrl}/sports/${sport}/odds`, {
        params: {
          apiKey: this.apiKey,
          regions,
          markets,
          oddsFormat,
          dateFormat
        }
      });
      
      // Log remaining requests info
      console.log(`Remaining requests: ${response.headers['x-requests-remaining']}`);
      console.log(`Used requests: ${response.headers['x-requests-used']}`);
      
      return response.data;
    } catch (error) {
      console.error(`Error fetching odds for ${sport}:`, error);
      throw error;
    }
  }

  /**
   * Get historical odds for a specific event
   * @param {string} eventId - Event ID
   * @param {string} regions - Regions for odds (e.g., 'us')
   * @param {string} markets - Markets to retrieve (e.g., 'h2h,spreads,totals')
   * @param {string} oddsFormat - Format for odds (e.g., 'american')
   * @param {string} dateFormat - Format for dates (e.g., 'iso')
   * @returns {Promise<Object>} Historical odds data
   */
  async getHistoricalOdds(eventId, regions = 'us', markets = 'h2h,spreads,totals', oddsFormat = 'american', dateFormat = 'iso') {
    try {
      const response = await axios.get(`${this.baseUrl}/sports/historical/${eventId}/odds`, {
        params: {
          apiKey: this.apiKey,
          regions,
          markets,
          oddsFormat,
          dateFormat
        }
      });
      return response.data;
    } catch (error) {
      console.error(`Error fetching historical odds for event ${eventId}:`, error);
      throw error;
    }
  }

  /**
   * Get scores for a specific sport
   * @param {string} sport - Sport key (e.g., 'basketball_nba')
   * @param {string} dateFormat - Format for dates (e.g., 'iso')
   * @returns {Promise<Array>} List of events with scores
   */
  async getScores(sport, dateFormat = 'iso') {
    try {
      const response = await axios.get(`${this.baseUrl}/sports/${sport}/scores`, {
        params: {
          apiKey: this.apiKey,
          dateFormat
        }
      });
      return response.data;
    } catch (error) {
      console.error(`Error fetching scores for ${sport}:`, error);
      throw error;
    }
  }
}

module.exports = OddsApiClient;
