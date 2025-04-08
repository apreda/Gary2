"use strict";
exports.id = 199;
exports.ids = [199];
exports.modules = {

/***/ 5627:
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// AIIntuitionModule.js
// Responsible for generating AI-powered insights and analysis

const DeepSeekClient = (__webpack_require__(6405)/* ["default"] */ .Z);
class AIIntuitionModule {
    constructor(apiKey){
        this.deepSeekClient = new DeepSeekClient(apiKey);
    }
    /**
   * Generate AI analysis for a potential bet
   * @param {Object} bet - Value bet object
   * @param {Object} eventData - Full event data
   * @returns {Promise<Object>} Enhanced bet with AI analysis
   */ async generateAnalysis(bet, eventData) {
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
                console.error("Error parsing DeepSeek response:", parseError);
                // Create fallback analysis
                analysis = this.createFallbackAnalysis(bet);
            }
            // Enhance bet with AI analysis
            return {
                ...bet,
                aiAnalysis: {
                    reasoning: analysis.analysis || "Analysis not available",
                    confidence: analysis.confidence || (bet.ev * 100).toFixed(1) + "%",
                    recentTrend: analysis.recentTrend || "Neutral",
                    publicPercentage: analysis.publicPercentage || "50%",
                    source: "_source" in analysis ? analysis._source : "deepseek"
                }
            };
        } catch (error) {
            console.error("Error generating AI analysis:", error);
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
   */ createFallbackAnalysis(bet) {
        const evPercentage = (bet.ev * 100).toFixed(1);
        let reasoning = `This ${bet.marketType} bet on ${bet.team || bet.selection} offers good value with an expected ROI of ${evPercentage}%. `;
        if (bet.marketType === "moneyline") {
            reasoning += `The true win probability appears higher than what the odds suggest.`;
        } else if (bet.marketType === "spread") {
            reasoning += `The spread of ${bet.line} points provides a favorable cushion based on team performance metrics.`;
        } else if (bet.marketType === "total") {
            reasoning += `The total of ${bet.line} points appears ${bet.selection === "over" ? "too low" : "too high"} based on scoring trends.`;
        }
        return {
            reasoning,
            confidence: evPercentage + "%",
            recentTrend: "Neutral",
            publicPercentage: "50%",
            source: "algorithm"
        };
    }
    /**
   * Map API sport key to user-friendly sport name
   * @param {string} sportKey - Sport key from API
   * @returns {string} User-friendly sport name
   */ mapSportKey(sportKey) {
        const sportMap = {
            "basketball_nba": "NBA",
            "basketball_ncaab": "CBB",
            "football_nfl": "NFL",
            "football_ncaaf": "CFB",
            "baseball_mlb": "MLB",
            "hockey_nhl": "NHL",
            "mma_mixed_martial_arts": "UFC",
            "soccer_epl": "Soccer",
            "soccer_usa_mls": "Soccer"
        };
        return sportMap[sportKey] || sportKey;
    }
    /**
   * Map market type to user-friendly bet type
   * @param {string} marketType - Market type
   * @returns {string} User-friendly bet type
   */ mapMarketType(marketType) {
        const marketMap = {
            "moneyline": "Moneyline",
            "spread": "Spread",
            "total": "Over/Under"
        };
        return marketMap[marketType] || marketType;
    }
    /**
   * Determine risk level based on expected value
   * @param {number} ev - Expected value
   * @returns {string} Risk level
   */ determineRiskLevel(ev) {
        if (ev >= 0.1) {
            return "Low"; // High EV = low risk
        } else if (ev >= 0.07) {
            return "Medium";
        } else if (ev >= 0.05) {
            return "High";
        } else {
            return "Degen"; // Low EV = high risk
        }
    }
    /**
   * Validate or override algorithm picks based on AI insights
   * @param {Array} valueBets - Ranked value bets
   * @returns {Promise<Array>} Enhanced and potentially reordered bets
   */ async enhanceAndValidatePicks(valueBets, eventData) {
        try {
            console.log(`Enhancing and validating ${valueBets.length} picks with AI insights...`);
            // Process top 10 bets (or fewer if less available)
            const topBets = valueBets.slice(0, 10);
            const enhancedBets = [];
            // Process bets sequentially to avoid overwhelming the API
            for (const bet of topBets){
                const enhancedBet = await this.generateAnalysis(bet, eventData);
                enhancedBets.push(enhancedBet);
            }
            // Re-rank bets based on combined algorithm + AI assessment
            enhancedBets.sort((a, b)=>{
                // Calculate combined score (70% algorithm, 30% AI confidence)
                const aScore = a.ev * 0.7 + parseFloat(a.aiAnalysis.confidence) / 100 * 0.3;
                const bScore = b.ev * 0.7 + parseFloat(b.aiAnalysis.confidence) / 100 * 0.3;
                return bScore - aScore;
            });
            console.log(`Enhanced and validated ${enhancedBets.length} picks with AI insights`);
            return enhancedBets;
        } catch (error) {
            console.error("Error enhancing and validating picks:", error);
            return valueBets; // Return original bets if enhancement fails
        }
    }
}
module.exports = AIIntuitionModule;


/***/ }),

/***/ 7474:
/***/ ((module) => {

// BetSizingModule.js
// Responsible for determining optimal bet sizes using Kelly Criterion

class BetSizingModule {
    constructor(bankroll = 100000){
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
   */ setBankroll(bankroll) {
        this.currentBankroll = bankroll;
    }
    /**
   * Calculate optimal bet size using Kelly Criterion
   * @param {Object} bet - Value bet object with EV
   * @returns {Object} Bet with sizing information
   */ calculateBetSize(bet) {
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
            const cappedKellyPercentage = Math.min(Math.max(0, kellyPercentage), this.maxKellyPercentage);
            // Calculate units based on bankroll and unit size
            const kellyUnits = cappedKellyPercentage * this.currentBankroll / this.unitSize;
            // Apply min/max constraints and round to nearest 0.5
            const units = Math.min(Math.max(this.minBetSize, Math.round(kellyUnits * 2) / 2), this.maxBetSize);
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
            console.error("Error calculating bet size:", error);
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
   */ getWinProbability(bet) {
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
   */ americanToDecimalOdds(americanOdds) {
        if (americanOdds > 0) {
            return 1 + americanOdds / 100;
        } else {
            return 1 + 100 / Math.abs(americanOdds);
        }
    }
    /**
   * Apply bet sizing to a list of value bets
   * @param {Array} valueBets - List of value bets
   * @returns {Array} Bets with sizing information
   */ applyBetSizing(valueBets) {
        try {
            console.log(`Applying bet sizing to ${valueBets.length} value bets...`);
            return valueBets.map((bet)=>this.calculateBetSize(bet));
        } catch (error) {
            console.error("Error applying bet sizing:", error);
            return valueBets;
        }
    }
    /**
   * Format bet for display
   * @param {Object} bet - Bet with sizing information
   * @returns {Object} Formatted bet for display
   */ formatBetForDisplay(bet) {
        try {
            // Format market-specific details
            let pickDetails = "";
            let odds = "";
            if (bet.marketType === "moneyline") {
                pickDetails = `${bet.team} ML`;
                odds = this.formatAmericanOdds(bet.odds);
            } else if (bet.marketType === "spread") {
                pickDetails = `${bet.team} ${this.formatSpread(bet.line)}`;
                odds = this.formatAmericanOdds(bet.odds);
            } else if (bet.marketType === "total") {
                pickDetails = `${bet.selection.toUpperCase()} ${bet.line}`;
                odds = this.formatAmericanOdds(bet.odds);
            }
            // Format time
            const gameTime = new Date(bet.startTime);
            const formattedTime = gameTime.toLocaleString("en-US", {
                month: "short",
                day: "numeric",
                hour: "numeric",
                minute: "2-digit",
                timeZoneName: "short"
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
                roi: (bet.sizing.roi * 100).toFixed(1) + "%",
                confidence: bet.aiAnalysis ? bet.aiAnalysis.confidence : (bet.ev * 100).toFixed(1) + "%",
                analysis: bet.aiAnalysis ? bet.aiAnalysis.reasoning : "",
                gameTime: formattedTime
            };
        } catch (error) {
            console.error("Error formatting bet for display:", error);
            return bet;
        }
    }
    /**
   * Format American odds for display
   * @param {number} odds - American odds
   * @returns {string} Formatted odds
   */ formatAmericanOdds(odds) {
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
   */ formatSpread(spread) {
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
   */ formatSport(sportKey) {
        const sportMap = {
            "basketball_nba": "NBA",
            "basketball_ncaab": "CBB",
            "football_nfl": "NFL",
            "football_ncaaf": "CFB",
            "baseball_mlb": "MLB",
            "hockey_nhl": "NHL",
            "mma_mixed_martial_arts": "UFC",
            "soccer_epl": "Soccer",
            "soccer_usa_mls": "Soccer"
        };
        return sportMap[sportKey] || sportKey;
    }
    /**
   * Format currency for display
   * @param {number} amount - Currency amount
   * @returns {string} Formatted currency
   */ formatCurrency(amount) {
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(amount);
    }
}
module.exports = BetSizingModule;


/***/ }),

/***/ 1193:
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// DataCollectionModule.js
// Responsible for collecting odds data from various sources

const OddsService = __webpack_require__(6960);
class DataCollectionModule {
    constructor(apiKey){
        this.oddsService = new OddsService(apiKey);
        this.supportedSports = [
            "basketball_nba",
            "basketball_ncaab",
            "football_nfl",
            "baseball_mlb",
            "hockey_nhl",
            "mma_mixed_martial_arts",
            "soccer_epl",
            "soccer_usa_mls"
        ];
    }
    /**
   * Fetch current odds data for all supported sports
   * @returns {Promise<Object>} Collected odds data
   */ async collectCurrentOdds() {
        try {
            console.log("Collecting current odds data for all supported sports...");
            const oddsData = await this.oddsService.getMultiSportOdds(this.supportedSports, "us", "h2h,spreads,totals");
            console.log(`Successfully collected odds data for ${Object.keys(oddsData).length} sports`);
            return oddsData;
        } catch (error) {
            console.error("Error collecting current odds data:", error);
            throw error;
        }
    }
    /**
   * Transform raw odds data into a format suitable for analysis
   * @param {Object} rawOddsData - Raw odds data from API
   * @returns {Object} Transformed data for analysis
   */ transformOddsForAnalysis(rawOddsData) {
        try {
            console.log("Transforming odds data for analysis...");
            // Initialize result structure
            const result = {
                events: [],
                sportsSummary: {}
            };
            // Process each sport
            Object.keys(rawOddsData).forEach((sportKey)=>{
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
                events.forEach((event)=>{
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
            console.error("Error transforming odds data for analysis:", error);
            throw error;
        }
    }
    /**
   * Transform a single event for analysis
   * @param {Object} event - Event from The Odds API
   * @param {string} sportKey - Sport key
   * @returns {Object} Transformed event
   */ transformEventForAnalysis(event, sportKey) {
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
            bookmaker.markets.forEach((market)=>{
                if (market.key === "h2h") {
                    // Moneyline market
                    const homeOutcome = market.outcomes.find((o)=>o.name === event.home_team);
                    const awayOutcome = market.outcomes.find((o)=>o.name === event.away_team);
                    const drawOutcome = market.outcomes.find((o)=>o.name === "Draw");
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
                } else if (market.key === "spreads") {
                    // Spread market
                    const homeOutcome1 = market.outcomes.find((o)=>o.name === event.home_team);
                    const awayOutcome1 = market.outcomes.find((o)=>o.name === event.away_team);
                    if (homeOutcome1 && awayOutcome1) {
                        markets.spread = {
                            homeSpread: homeOutcome1.point,
                            awaySpread: awayOutcome1.point,
                            homeOdds: homeOutcome1.price,
                            awayOdds: awayOutcome1.price,
                            homeImpliedProb: this.oddsToImpliedProbability(homeOutcome1.price),
                            awayImpliedProb: this.oddsToImpliedProbability(awayOutcome1.price)
                        };
                    }
                } else if (market.key === "totals") {
                    // Total market
                    const overOutcome = market.outcomes.find((o)=>o.name === "Over");
                    const underOutcome = market.outcomes.find((o)=>o.name === "Under");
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
            console.error("Error transforming event for analysis:", error);
            return null;
        }
    }
    /**
   * Convert American odds to implied probability
   * @param {number} odds - American odds
   * @returns {number} Implied probability (0-1)
   */ oddsToImpliedProbability(odds) {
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
   */ async fetchHistoricalData(team, sport) {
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


/***/ }),

/***/ 650:
/***/ ((module) => {

// GaryPersonalityModule.js
// Responsible for adding Gary's unique personality to betting picks

class GaryPersonalityModule {
    constructor(){
        // Gary's signature phrases
        this.signaturePhrases = [
            "If you're scared, go bet on tennis.",
            "I've got this one circled in red marker.",
            "This is a 3-unit kinda night, kid.",
            "We don't fade winners. We ride 'til the wheels fall off.",
            "You wanna talk analytics? I've got a gut and a cigar, that's all I need.",
            "Let me tell you something about road dogs on Monday nights…",
            "Fade me if you want, but don't cry when I hit a heater.",
            "I was betting spreads while you were learning fractions."
        ];
        // Gary's confidence expressions
        this.confidenceExpressions = {
            high: [
                "I'm all over this one like white on rice.",
                "This is a lock, kid. Mortgage the house.",
                "I'd bet my last cigar on this one.",
                "The Wallet has spoken. This one's gold.",
                "I've got this one circled in red marker for a reason."
            ],
            medium: [
                "I like this one. Not love, but like.",
                "This ain't my best play, but it's solid.",
                "The numbers look good, my gut feels decent.",
                "I'm putting my own money on this, if that tells ya something.",
                "Not a five-alarm fire, but worth a play."
            ],
            low: [
                "This is a flyer, but I smell something here.",
                "Small play only. Don't go crazy.",
                "My gut says there's value, but proceed with caution.",
                "Worth a sprinkle, nothing more.",
                "This is for the thrill-seekers only."
            ]
        };
        // Gary's reasoning styles
        this.reasoningStyles = [
            "I've been watching {team} all season, and let me tell you something...",
            "Back in '92, Ditka taught me something about games like this...",
            "You won't hear this on ESPN, but {team} has a secret weapon...",
            "The sharps are all over this one, and for good reason...",
            "I've got a buddy who works the locker room, and he tells me...",
            "The Vegas boys messed up with this line. They're practically giving away money...",
            "When you've been in this game as long as I have, you spot these patterns..."
        ];
        // Gary's trend commentary
        this.trendCommentary = {
            positive: [
                "{team} is hotter than a skillet in July right now.",
                "{team} has been cashing tickets like it's their job lately.",
                "The boys in {team} have been making me money hand over fist.",
                "{team} has been covering spreads like they're getting a commission.",
                "I've been riding {team} like a rental car, and the mileage has been worth it."
            ],
            negative: [
                "{team} has been colder than my ex-wife's heart lately.",
                "{team} couldn't cover a twin bed with a king-size sheet right now.",
                "I wouldn't touch {team} with your money lately.",
                "{team} has been burning money faster than a rookie in Vegas.",
                "The boys in {team} need to wake up and smell the coffee."
            ],
            neutral: [
                "{team} has been up and down like a yo-yo.",
                "Can't get a read on {team} lately, they're more unpredictable than the weather.",
                "{team} has been middle of the road, but I see something changing.",
                "The books have had {team} pegged, but I think that changes tonight.",
                "{team} is due for a breakout. Law of averages, kid."
            ]
        };
        // Gary's pick introductions
        this.pickIntroductions = [
            "Alright, listen up. Here's what Gary's got for you today:",
            "I've been studying the lines all morning with my coffee and cigar. Here's what I like:",
            "The Wallet has spoken. Today's plays are locked and loaded:",
            "I've got three plays today that'll make your bookie sweat:",
            "Forget what those analytics nerds are saying. Gary's got the real scoop:"
        ];
        // Gary's pick conclusions
        this.pickConclusions = [
            "That's it for today. Fade me if you want, but don't come crying when I hit a heater.",
            "Ride with me or cry later. Your choice, kid.",
            "That's what The Wallet is playing today. You're welcome.",
            "Those are my plays. The rest is up to you and the gambling gods.",
            "Take it or leave it. Gary's just here to make you money."
        ];
    }
    /**
   * Get a random item from an array
   * @param {Array} array - Array to select from
   * @returns {string} Random item
   */ getRandomItem(array) {
        return array[Math.floor(Math.random() * array.length)];
    }
    /**
   * Get a confidence expression based on expected value
   * @param {number} ev - Expected value
   * @returns {string} Confidence expression
   */ getConfidenceExpression(ev) {
        if (ev >= 0.08) {
            return this.getRandomItem(this.confidenceExpressions.high);
        } else if (ev >= 0.05) {
            return this.getRandomItem(this.confidenceExpressions.medium);
        } else {
            return this.getRandomItem(this.confidenceExpressions.low);
        }
    }
    /**
   * Get trend commentary based on team's recent performance
   * @param {string} team - Team name
   * @param {string} trend - Trend direction (positive, negative, neutral)
   * @returns {string} Trend commentary
   */ getTrendCommentary(team, trend) {
        const commentary = this.getRandomItem(this.trendCommentary[trend] || this.trendCommentary.neutral);
        return commentary.replace("{team}", team);
    }
    /**
   * Get reasoning style with team name inserted
   * @param {string} team - Team name
   * @returns {string} Reasoning style
   */ getReasoningStyle(team) {
        const style = this.getRandomItem(this.reasoningStyles);
        return style.replace("{team}", team);
    }
    /**
   * Add Gary's personality to a pick
   * @param {Object} pick - Pick object
   * @returns {Object} Enhanced pick with Gary's personality
   */ enhancePickWithPersonality(pick) {
        try {
            // Extract team name
            let team = pick.team || pick.selection;
            if (!team && pick.homeTeam && pick.awayTeam) {
                team = pick.marketType === "total" ? `${pick.homeTeam} vs ${pick.awayTeam}` : Math.random() > 0.5 ? pick.homeTeam : pick.awayTeam;
            }
            // Determine trend based on recent performance (mock for now)
            const trend = [
                "positive",
                "negative",
                "neutral"
            ][Math.floor(Math.random() * 3)];
            // Get Gary's confidence expression based on expected value
            const confidenceExpression = this.getConfidenceExpression(pick.ev);
            // Get trend commentary
            const trendCommentary = this.getTrendCommentary(team, trend);
            // Get reasoning style
            const reasoningStyle = this.getReasoningStyle(team);
            // Create Gary's analysis
            let garyAnalysis = `${confidenceExpression} ${reasoningStyle} `;
            // Add original analysis if available
            if (pick.aiAnalysis && pick.aiAnalysis.reasoning) {
                garyAnalysis += pick.aiAnalysis.reasoning;
            }
            // Add trend commentary
            garyAnalysis += ` ${trendCommentary}`;
            // Add a signature phrase occasionally
            if (Math.random() > 0.7) {
                garyAnalysis += ` ${this.getRandomItem(this.signaturePhrases)}`;
            }
            // Return enhanced pick
            return {
                ...pick,
                garyAnalysis,
                garyConfidence: confidenceExpression,
                garyTrendCommentary: trendCommentary,
                garySignaturePhrase: this.getRandomItem(this.signaturePhrases)
            };
        } catch (error) {
            console.error("Error enhancing pick with Gary's personality:", error);
            return pick;
        }
    }
    /**
   * Add Gary's personality to a collection of picks
   * @param {Array} picks - Array of pick objects
   * @returns {Object} Enhanced picks with Gary's introduction and conclusion
   */ enhancePicksCollection(picks) {
        try {
            // Enhance each pick with Gary's personality
            const enhancedPicks = picks.map((pick)=>this.enhancePickWithPersonality(pick));
            // Add Gary's introduction and conclusion
            return {
                introduction: this.getRandomItem(this.pickIntroductions),
                picks: enhancedPicks,
                conclusion: this.getRandomItem(this.pickConclusions),
                timestamp: new Date().toISOString(),
                _source: "gary"
            };
        } catch (error) {
            console.error("Error enhancing picks collection with Gary's personality:", error);
            return {
                picks
            };
        }
    }
}
module.exports = GaryPersonalityModule;


/***/ }),

/***/ 2855:
/***/ ((module) => {

// ProbabilityEstimator.js
// Responsible for calculating true win probabilities based on data

class ProbabilityEstimator {
    constructor(){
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
   */ calculateWinProbabilities(event, homeTeamData, awayTeamData) {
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
            console.error("Error calculating win probabilities:", error);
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
   */ getMarketImpliedProbabilities(event) {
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
        } else if (event.markets.spread) {
            // Convert spread to win probability using a simple model
            const spreadPoints = event.markets.spread.homeSpread;
            // Each point on the spread is roughly worth 4% win probability
            const spreadProb = 0.5 - spreadPoints * 0.04;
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
   */ calculateModelProbabilities(homeTeamData, awayTeamData) {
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
        const homeAdvantage = homeGames > 0 ? homeTeamData.recentForm.homeAway.home.wins / homeGames - 0.5 : this.HOME_ADVANTAGE;
        const awayDisadvantage = awayGames > 0 ? 0.5 - awayTeamData.recentForm.homeAway.away.wins / awayGames : this.HOME_ADVANTAGE;
        // Combine factors
        let homeWinProb = 0.5 + (homeWinRate - 0.5) * 0.3 + // Recent form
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
   */ blendProbabilities(marketProbs, modelProbs) {
        // If no model probabilities, return market probabilities
        if (!modelProbs) return marketProbs;
        // Blend using market efficiency weight
        const homeWin = marketProbs.homeWin * this.MARKET_EFFICIENCY + modelProbs.homeWin * (1 - this.MARKET_EFFICIENCY);
        const awayWin = marketProbs.awayWin * this.MARKET_EFFICIENCY + modelProbs.awayWin * (1 - this.MARKET_EFFICIENCY);
        const draw = marketProbs.draw * this.MARKET_EFFICIENCY + modelProbs.draw * (1 - this.MARKET_EFFICIENCY);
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
   */ calculateSpreadProbabilities(event, winProbabilities) {
        if (!event.markets.spread) return null;
        const homeSpread = event.markets.spread.homeSpread;
        const marketProb = event.markets.spread.homeImpliedProb;
        // Adjust win probability based on spread
        // Each point is worth roughly 4% win probability
        const spreadAdjustment = homeSpread * 0.04;
        const modelProb = winProbabilities.blended.homeWin + spreadAdjustment;
        // Blend market and model
        const blendedProb = marketProb * this.MARKET_EFFICIENCY + modelProb * (1 - this.MARKET_EFFICIENCY);
        return {
            homeSpreadCover: Math.max(0.05, Math.min(0.95, blendedProb)),
            awaySpreadCover: 1 - Math.max(0.05, Math.min(0.95, blendedProb))
        };
    }
    /**
   * Calculate total probabilities
   * @param {Object} event - Event data with odds
   * @returns {Object} Total probabilities
   */ calculateTotalProbabilities(event) {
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


/***/ }),

/***/ 6263:
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// SportsBettingAlgorithm.js
// Main algorithm that orchestrates all modules to generate daily picks

const DataCollectionModule = __webpack_require__(1193);
const ProbabilityEstimator = __webpack_require__(2855);
const ValueAssessor = __webpack_require__(9147);
const AIIntuitionModule = __webpack_require__(5627);
const BetSizingModule = __webpack_require__(7474);
const GaryPersonalityModule = __webpack_require__(650);
class SportsBettingAlgorithm {
    constructor(config = {}){
        // Initialize configuration with defaults
        this.config = {
            oddsApiKey: config.oddsApiKey || process.env.ODDS_API_KEY || "YOUR_ODDS_API_KEY",
            deepSeekApiKey: config.deepSeekApiKey || process.env.DEEPSEEK_API_KEY || "sk-e152033b0df24da6ad23ae1f0eeb3c99",
            initialBankroll: config.initialBankroll || 100000,
            pickCount: config.pickCount || 3,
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
   */ async generate_betting_recommendations(options = {}) {
        try {
            console.log("Generating betting recommendations...");
            // Step 1: Collect odds data
            console.log("Step 1: Collecting odds data...");
            const rawOddsData = await this.dataCollector.collectCurrentOdds();
            const transformedData = this.dataCollector.transformOddsForAnalysis(rawOddsData);
            // Step 2: Calculate probabilities for each event
            console.log("Step 2: Calculating probabilities...");
            const eventsWithProbabilities = [];
            for (const event of transformedData.events){
                // Fetch historical data for teams (mock data for now)
                const homeTeamData = await this.dataCollector.fetchHistoricalData(event.homeTeam, event.sport);
                const awayTeamData = await this.dataCollector.fetchHistoricalData(event.awayTeam, event.sport);
                // Calculate win probabilities
                const winProbabilities = this.probabilityEstimator.calculateWinProbabilities(event, homeTeamData, awayTeamData);
                // Calculate spread probabilities if spread market exists
                let spreadProbabilities = null;
                if (event.markets.spread) {
                    spreadProbabilities = this.probabilityEstimator.calculateSpreadProbabilities(event, winProbabilities);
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
            console.log("Step 3: Assessing value...");
            const assessedEvents = eventsWithProbabilities.map((event)=>this.valueAssessor.assessEventValue(event, event.probabilities));
            // Step 4: Rank value bets
            console.log("Step 4: Ranking value bets...");
            const rankedValueBets = this.valueAssessor.rankValueBets(assessedEvents);
            // Step 5: Enhance with AI intuition
            console.log("Step 5: Enhancing with AI intuition...");
            const enhancedBets = await this.aiIntuition.enhanceAndValidatePicks(rankedValueBets.slice(0, 10), transformedData);
            // Step 6: Apply bet sizing
            console.log("Step 6: Applying bet sizing...");
            const sizedBets = this.betSizing.applyBetSizing(enhancedBets);
            // Step 7: Format for display
            console.log("Step 7: Formatting for display...");
            const formattedBets = sizedBets.map((bet)=>this.betSizing.formatBetForDisplay(bet));
            // Get top N picks
            const topPicks = formattedBets.slice(0, this.config.pickCount);
            console.log(`Generated ${topPicks.length} betting recommendations`);
            // Enhance picks with Gary's personality
            console.log("Step 8: Adding Gary's personality to picks...");
            const garyEnhancedPicks = this.garyPersonality.enhancePicksCollection(topPicks);
            return garyEnhancedPicks;
        } catch (error) {
            console.error("Error generating betting recommendations:", error);
            throw error;
        }
    }
    /**
   * Update wallet with bet results
   * @param {Object} bet - Bet object
   * @param {boolean} isWin - Whether the bet won
   * @param {Object} walletData - Current wallet data
   * @returns {Object} Updated wallet data
   */ updateWalletWithResult(bet, isWin, walletData) {
        try {
            console.log(`Updating wallet for ${bet.pick} - ${isWin ? "WIN" : "LOSS"}`);
            // Parse units and calculate stake
            const units = parseFloat(bet.units);
            const stake = units * 1000; // 1 unit = $1,000
            // Calculate profit/loss
            let profitLoss = 0;
            if (isWin) {
                // For winning bets, calculate profit based on odds
                const odds = parseInt(bet.odds.replace(/[+\-]/g, ""));
                if (bet.odds.startsWith("+")) {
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
                        type: isWin ? "win" : "loss",
                        amount: profitLoss,
                        description: bet.pick + " " + bet.odds,
                        date: new Date().toLocaleDateString("en-US", {
                            month: "short",
                            day: "2-digit",
                            year: "numeric"
                        })
                    },
                    ...walletData.recentTransactions.slice(0, 4) // Keep last 5 transactions
                ]
            };
            return updatedWallet;
        } catch (error) {
            console.error("Error updating wallet with result:", error);
            return walletData;
        }
    }
}
module.exports = SportsBettingAlgorithm;


/***/ }),

/***/ 9147:
/***/ ((module) => {

// ValueAssessor.js
// Responsible for calculating expected value and identifying value bets

class ValueAssessor {
    constructor(){
        // Threshold for considering a bet as "value"
        this.VALUE_THRESHOLD = 0.03; // 3% edge
        this.HIGH_VALUE_THRESHOLD = 0.07; // 7% edge for high value bets
    }
    /**
   * Calculate expected value for a bet
   * @param {number} odds - American odds
   * @param {number} trueProb - True probability (0-1)
   * @returns {number} Expected value (as a decimal)
   */ calculateEV(odds, trueProb) {
        try {
            // Convert American odds to decimal odds
            const decimalOdds = this.americanToDecimalOdds(odds);
            // Calculate EV: (probability * (potential profit)) - (1 - probability)
            const ev = trueProb * (decimalOdds - 1) - (1 - trueProb);
            return ev;
        } catch (error) {
            console.error("Error calculating EV:", error);
            return 0;
        }
    }
    /**
   * Convert American odds to decimal odds
   * @param {number} americanOdds - American odds
   * @returns {number} Decimal odds
   */ americanToDecimalOdds(americanOdds) {
        if (americanOdds > 0) {
            return 1 + americanOdds / 100;
        } else {
            return 1 + 100 / Math.abs(americanOdds);
        }
    }
    /**
   * Assess value for all markets in an event
   * @param {Object} event - Event data with odds
   * @param {Object} probabilities - Calculated probabilities
   * @returns {Object} Value assessment for all markets
   */ assessEventValue(event, probabilities) {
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
                result.markets.moneyline = this.assessMoneylineValue(event.markets.moneyline, probabilities.winProbabilities.blended);
            }
            // Assess spread value
            if (event.markets.spread && probabilities.spreadProbabilities) {
                result.markets.spread = this.assessSpreadValue(event.markets.spread, probabilities.spreadProbabilities);
            }
            // Assess total value
            if (event.markets.total && probabilities.totalProbabilities) {
                result.markets.total = this.assessTotalValue(event.markets.total, probabilities.totalProbabilities);
            }
            return result;
        } catch (error) {
            console.error("Error assessing event value:", error);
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
   */ assessMoneylineValue(market, probabilities) {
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
            bestBet = "home";
            bestEV = homeEV;
        } else if (awayEV > this.VALUE_THRESHOLD && awayEV >= homeEV && awayEV >= drawEV) {
            bestBet = "away";
            bestEV = awayEV;
        } else if (drawEV > this.VALUE_THRESHOLD && drawEV >= homeEV && drawEV >= awayEV) {
            bestBet = "draw";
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
   */ assessSpreadValue(market, probabilities) {
        const homeEV = this.calculateEV(market.homeOdds, probabilities.homeSpreadCover);
        const awayEV = this.calculateEV(market.awayOdds, probabilities.awaySpreadCover);
        // Determine best bet
        let bestBet = null;
        let bestEV = 0;
        if (homeEV > this.VALUE_THRESHOLD && homeEV >= awayEV) {
            bestBet = "home";
            bestEV = homeEV;
        } else if (awayEV > this.VALUE_THRESHOLD && awayEV >= homeEV) {
            bestBet = "away";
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
   */ assessTotalValue(market, probabilities) {
        const overEV = this.calculateEV(market.overOdds, probabilities.over);
        const underEV = this.calculateEV(market.underOdds, probabilities.under);
        // Determine best bet
        let bestBet = null;
        let bestEV = 0;
        if (overEV > this.VALUE_THRESHOLD && overEV >= underEV) {
            bestBet = "over";
            bestEV = overEV;
        } else if (underEV > this.VALUE_THRESHOLD && underEV >= overEV) {
            bestBet = "under";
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
   */ rankValueBets(assessedEvents) {
        try {
            console.log("Ranking value bets across all events...");
            const valueBets = [];
            // Extract all value bets from assessed events
            assessedEvents.forEach((event)=>{
                // Check moneyline
                if (event.markets.moneyline && event.markets.moneyline.isValue) {
                    valueBets.push(this.createValueBetObject(event, "moneyline", event.markets.moneyline));
                }
                // Check spread
                if (event.markets.spread && event.markets.spread.isValue) {
                    valueBets.push(this.createValueBetObject(event, "spread", event.markets.spread));
                }
                // Check total
                if (event.markets.total && event.markets.total.isValue) {
                    valueBets.push(this.createValueBetObject(event, "total", event.markets.total));
                }
            });
            // Sort by expected value (descending)
            valueBets.sort((a, b)=>b.ev - a.ev);
            console.log(`Found ${valueBets.length} value bets`);
            return valueBets;
        } catch (error) {
            console.error("Error ranking value bets:", error);
            return [];
        }
    }
    /**
   * Create a value bet object for ranking
   * @param {Object} event - Event data
   * @param {string} marketType - Market type (moneyline, spread, total)
   * @param {Object} marketAssessment - Value assessment for the market
   * @returns {Object} Value bet object
   */ createValueBetObject(event, marketType, marketAssessment) {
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
        if (marketType === "moneyline") {
            if (bet.selection === "home") {
                bet.team = event.homeTeam;
                bet.odds = event.markets.moneyline.homeOdds;
                bet.probability = marketAssessment.homeEV / (marketAssessment.homeEV + 1);
            } else if (bet.selection === "away") {
                bet.team = event.awayTeam;
                bet.odds = event.markets.moneyline.awayOdds;
                bet.probability = marketAssessment.awayEV / (marketAssessment.awayEV + 1);
            } else {
                bet.team = "Draw";
                bet.odds = event.markets.moneyline.drawOdds;
                bet.probability = marketAssessment.drawEV / (marketAssessment.drawEV + 1);
            }
            bet.line = null;
        } else if (marketType === "spread") {
            if (bet.selection === "home") {
                bet.team = event.homeTeam;
                bet.odds = event.markets.spread.homeOdds;
                bet.line = event.markets.spread.homeSpread;
            } else {
                bet.team = event.awayTeam;
                bet.odds = event.markets.spread.awayOdds;
                bet.line = event.markets.spread.awaySpread;
            }
        } else if (marketType === "total") {
            bet.team = null;
            bet.line = event.markets.total.total;
            if (bet.selection === "over") {
                bet.odds = event.markets.total.overOdds;
            } else {
                bet.odds = event.markets.total.underOdds;
            }
        }
        return bet;
    }
}
module.exports = ValueAssessor;


/***/ }),

/***/ 3199:
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Export all algorithm components

const SportsBettingAlgorithm = __webpack_require__(6263);
const DataCollectionModule = __webpack_require__(1193);
const ProbabilityEstimator = __webpack_require__(2855);
const ValueAssessor = __webpack_require__(9147);
const AIIntuitionModule = __webpack_require__(5627);
const BetSizingModule = __webpack_require__(7474);
module.exports = {
    SportsBettingAlgorithm,
    DataCollectionModule,
    ProbabilityEstimator,
    ValueAssessor,
    AIIntuitionModule,
    BetSizingModule
};


/***/ })

};
;