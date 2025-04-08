"use strict";
exports.id = 960;
exports.ids = [960];
exports.modules = {

/***/ 3111:
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// The Odds API Client

const axios = __webpack_require__(2167);
class OddsApiClient {
    constructor(apiKey){
        this.apiKey = apiKey;
        this.baseUrl = "https://api.the-odds-api.com/v4";
    }
    /**
   * Get sports list
   * @returns {Promise<Array>} List of available sports
   */ async getSports() {
        try {
            const response = await axios.get(`${this.baseUrl}/sports`, {
                params: {
                    apiKey: this.apiKey
                }
            });
            return response.data;
        } catch (error) {
            console.error("Error fetching sports:", error);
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
   */ async getOdds(sport, regions = "us", markets = "h2h,spreads,totals", oddsFormat = "american", dateFormat = "iso") {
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
            console.log(`Remaining requests: ${response.headers["x-requests-remaining"]}`);
            console.log(`Used requests: ${response.headers["x-requests-used"]}`);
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
   */ async getHistoricalOdds(eventId, regions = "us", markets = "h2h,spreads,totals", oddsFormat = "american", dateFormat = "iso") {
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
   */ async getScores(sport, dateFormat = "iso") {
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


/***/ }),

/***/ 6960:
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// API service for fetching and managing odds data

const OddsApiClient = __webpack_require__(3111);
class OddsService {
    constructor(apiKey){
        this.client = new OddsApiClient(apiKey);
        this.cache = {
            sports: null,
            odds: {},
            lastFetched: {}
        };
        this.cacheDuration = 5 * 60 * 1000; // 5 minutes in milliseconds
    }
    /**
   * Get all available sports
   * @returns {Promise<Array>} List of available sports
   */ async getSports() {
        // Check if we have cached data that's still fresh
        if (this.cache.sports && this.cache.lastFetched.sports && Date.now() - this.cache.lastFetched.sports < this.cacheDuration) {
            return this.cache.sports;
        }
        try {
            const sports = await this.client.getSports();
            // Cache the results
            this.cache.sports = sports;
            this.cache.lastFetched.sports = Date.now();
            return sports;
        } catch (error) {
            console.error("Error in getSports service:", error);
            // If we have stale cached data, return it rather than failing
            if (this.cache.sports) {
                console.log("Returning stale cached sports data");
                return this.cache.sports;
            }
            throw error;
        }
    }
    /**
   * Get odds for a specific sport
   * @param {string} sport - Sport key (e.g., 'basketball_nba')
   * @param {string} regions - Regions for odds (e.g., 'us')
   * @param {string} markets - Markets to retrieve (e.g., 'h2h,spreads,totals')
   * @returns {Promise<Array>} List of events with odds
   */ async getOdds(sport, regions = "us", markets = "h2h,spreads,totals") {
        const cacheKey = `${sport}-${regions}-${markets}`;
        // Check if we have cached data that's still fresh
        if (this.cache.odds[cacheKey] && this.cache.lastFetched[cacheKey] && Date.now() - this.cache.lastFetched[cacheKey] < this.cacheDuration) {
            return this.cache.odds[cacheKey];
        }
        try {
            const odds = await this.client.getOdds(sport, regions, markets);
            // Cache the results
            this.cache.odds[cacheKey] = odds;
            this.cache.lastFetched[cacheKey] = Date.now();
            return odds;
        } catch (error) {
            console.error(`Error in getOdds service for ${sport}:`, error);
            // If we have stale cached data, return it rather than failing
            if (this.cache.odds[cacheKey]) {
                console.log(`Returning stale cached odds data for ${sport}`);
                return this.cache.odds[cacheKey];
            }
            throw error;
        }
    }
    /**
   * Get odds for multiple sports
   * @param {Array} sports - Array of sport keys
   * @param {string} regions - Regions for odds
   * @param {string} markets - Markets to retrieve
   * @returns {Promise<Object>} Object with sport keys and their odds
   */ async getMultiSportOdds(sports, regions = "us", markets = "h2h,spreads,totals") {
        const results = {};
        // Use Promise.allSettled to handle partial failures
        const promises = sports.map((sport)=>this.getOdds(sport, regions, markets).then((odds)=>{
                results[sport] = odds;
            }).catch((error)=>{
                console.error(`Failed to fetch odds for ${sport}:`, error);
                results[sport] = []; // Empty array for failed fetches
            }));
        await Promise.allSettled(promises);
        return results;
    }
    /**
   * Transform API data to match our betting board format
   * @param {Object} apiData - Data from The Odds API
   * @returns {Object} Transformed data for the betting board
   */ transformApiDataToBoardFormat(apiData) {
        // Map of sport keys to our internal sport IDs
        const sportKeyMap = {
            "basketball_nba": "nba",
            "basketball_ncaab": "cbb",
            "football_nfl": "nfl",
            "football_ncaaf": "cfb",
            "baseball_mlb": "mlb",
            "hockey_nhl": "nhl",
            "mma_mixed_martial_arts": "ufc",
            "soccer_epl": "soccer",
            "soccer_usa_mls": "soccer",
            "soccer_spain_la_liga": "soccer"
        };
        // Initialize result structure
        const result = {
            sports: [],
            games: {}
        };
        // Process each sport
        Object.keys(apiData).forEach((sportKey)=>{
            const events = apiData[sportKey];
            if (!events || events.length === 0) return;
            // Map API sport key to our internal sport ID
            const sportId = sportKeyMap[sportKey] || sportKey;
            // Add sport to sports array if not already there
            if (!result.sports.find((s)=>s.id === sportId)) {
                const sportInfo = this.getSportInfo(sportId);
                result.sports.push(sportInfo);
                result.games[sportId] = [];
            }
            // Process each event for this sport
            events.forEach((event)=>{
                const game = this.transformEventToGame(event, sportId);
                if (game) {
                    result.games[sportId].push(game);
                }
            });
        });
        return result;
    }
    /**
   * Get sport information by ID
   * @param {string} sportId - Internal sport ID
   * @returns {Object} Sport information
   */ getSportInfo(sportId) {
        const sportMap = {
            "nba": {
                id: "nba",
                name: "NBA",
                icon: "\uD83C\uDFC0",
                active: true
            },
            "cbb": {
                id: "cbb",
                name: "CBB",
                icon: "\uD83C\uDFC0",
                active: true
            },
            "nfl": {
                id: "nfl",
                name: "NFL",
                icon: "\uD83C\uDFC8",
                active: true
            },
            "cfb": {
                id: "cfb",
                name: "CFB",
                icon: "\uD83C\uDFC8",
                active: true
            },
            "mlb": {
                id: "mlb",
                name: "MLB",
                icon: "⚾",
                active: true
            },
            "nhl": {
                id: "nhl",
                name: "NHL",
                icon: "\uD83C\uDFD2",
                active: true
            },
            "ufc": {
                id: "ufc",
                name: "UFC",
                icon: "\uD83E\uDD4A",
                active: true
            },
            "soccer": {
                id: "soccer",
                name: "Soccer",
                icon: "⚽",
                active: true
            }
        };
        return sportMap[sportId] || {
            id: sportId,
            name: sportId.toUpperCase(),
            icon: "\uD83C\uDFAE",
            active: true
        };
    }
    /**
   * Transform API event to game format for our betting board
   * @param {Object} event - Event from The Odds API
   * @param {string} sportId - Internal sport ID
   * @returns {Object} Game object for betting board
   */ transformEventToGame(event, sportId) {
        try {
            // Extract teams
            const homeTeam = {
                name: event.home_team,
                logo: event.home_team.charAt(0),
                record: "" // API doesn't provide records
            };
            const awayTeam = {
                name: event.away_team,
                logo: event.away_team.charAt(0),
                record: "" // API doesn't provide records
            };
            // Initialize markets
            const markets = {
                moneyline: {
                    home: "N/A",
                    away: "N/A",
                    draw: null,
                    lastUpdate: event.commence_time,
                    movement: {
                        home: "none",
                        away: "none",
                        draw: "none"
                    }
                },
                spread: {
                    home: "N/A",
                    away: "N/A",
                    lastUpdate: event.commence_time,
                    movement: {
                        home: "none",
                        away: "none"
                    }
                },
                total: {
                    over: "N/A",
                    under: "N/A",
                    value: "N/A",
                    lastUpdate: event.commence_time,
                    movement: {
                        over: "none",
                        under: "none"
                    }
                }
            };
            // Process bookmakers (we'll use the first one with each market type)
            if (event.bookmakers && event.bookmakers.length > 0) {
                // Use the first bookmaker for simplicity
                const bookmaker = event.bookmakers[0];
                // Process markets
                bookmaker.markets.forEach((market)=>{
                    if (market.key === "h2h") {
                        // Moneyline (h2h)
                        market.outcomes.forEach((outcome)=>{
                            if (outcome.name === homeTeam.name) {
                                markets.moneyline.home = outcome.price > 0 ? `+${outcome.price}` : outcome.price.toString();
                            } else if (outcome.name === awayTeam.name) {
                                markets.moneyline.away = outcome.price > 0 ? `+${outcome.price}` : outcome.price.toString();
                            } else if (outcome.name === "Draw") {
                                markets.moneyline.draw = outcome.price > 0 ? `+${outcome.price}` : outcome.price.toString();
                            }
                        });
                    } else if (market.key === "spreads") {
                        // Point spreads
                        market.outcomes.forEach((outcome)=>{
                            const pointStr = outcome.point > 0 ? `+${outcome.point}` : outcome.point.toString();
                            const priceStr = outcome.price > 0 ? `+${outcome.price}` : outcome.price.toString();
                            const formattedOdds = `${pointStr} (${priceStr})`;
                            if (outcome.name === homeTeam.name) {
                                markets.spread.home = formattedOdds;
                            } else if (outcome.name === awayTeam.name) {
                                markets.spread.away = formattedOdds;
                            }
                        });
                    } else if (market.key === "totals") {
                        // Totals (over/under)
                        market.outcomes.forEach((outcome)=>{
                            const priceStr = outcome.price > 0 ? `+${outcome.price}` : outcome.price.toString();
                            if (outcome.name === "Over") {
                                markets.total.over = `O ${outcome.point} (${priceStr})`;
                                markets.total.value = outcome.point.toString();
                            } else if (outcome.name === "Under") {
                                markets.total.under = `U ${outcome.point} (${priceStr})`;
                            }
                        });
                    }
                });
            }
            // Create game object
            return {
                id: event.id,
                homeTeam,
                awayTeam,
                startTime: event.commence_time,
                channel: this.getRandomChannel(),
                markets
            };
        } catch (error) {
            console.error("Error transforming event to game:", error);
            return null;
        }
    }
    /**
   * Get a random TV channel for display purposes
   * @returns {string} Random channel name
   */ getRandomChannel() {
        const channels = [
            "ESPN",
            "FOX",
            "CBS",
            "NBC",
            "TNT",
            "ABC",
            "MAX",
            "FDOK",
            "USA",
            "MLB"
        ];
        return channels[Math.floor(Math.random() * channels.length)];
    }
}
module.exports = OddsService;


/***/ })

};
;