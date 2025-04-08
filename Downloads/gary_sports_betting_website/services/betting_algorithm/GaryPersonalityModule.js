// GaryPersonalityModule.js
// Responsible for adding Gary's unique personality to betting picks

class GaryPersonalityModule {
  constructor() {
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
   */
  getRandomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
  }

  /**
   * Get a confidence expression based on expected value
   * @param {number} ev - Expected value
   * @returns {string} Confidence expression
   */
  getConfidenceExpression(ev) {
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
   */
  getTrendCommentary(team, trend) {
    const commentary = this.getRandomItem(this.trendCommentary[trend] || this.trendCommentary.neutral);
    return commentary.replace('{team}', team);
  }

  /**
   * Get reasoning style with team name inserted
   * @param {string} team - Team name
   * @returns {string} Reasoning style
   */
  getReasoningStyle(team) {
    const style = this.getRandomItem(this.reasoningStyles);
    return style.replace('{team}', team);
  }

  /**
   * Add Gary's personality to a pick
   * @param {Object} pick - Pick object
   * @returns {Object} Enhanced pick with Gary's personality
   */
  enhancePickWithPersonality(pick) {
    try {
      // Extract team name
      let team = pick.team || pick.selection;
      if (!team && pick.homeTeam && pick.awayTeam) {
        team = pick.marketType === 'total' ? `${pick.homeTeam} vs ${pick.awayTeam}` : 
               (Math.random() > 0.5 ? pick.homeTeam : pick.awayTeam);
      }

      // Determine trend based on recent performance (mock for now)
      const trend = ['positive', 'negative', 'neutral'][Math.floor(Math.random() * 3)];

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
      console.error('Error enhancing pick with Gary\'s personality:', error);
      return pick;
    }
  }

  /**
   * Add Gary's personality to a collection of picks
   * @param {Array} picks - Array of pick objects
   * @returns {Object} Enhanced picks with Gary's introduction and conclusion
   */
  enhancePicksCollection(picks) {
    try {
      // Enhance each pick with Gary's personality
      const enhancedPicks = picks.map(pick => this.enhancePickWithPersonality(pick));

      // Add Gary's introduction and conclusion
      return {
        introduction: this.getRandomItem(this.pickIntroductions),
        picks: enhancedPicks,
        conclusion: this.getRandomItem(this.pickConclusions),
        timestamp: new Date().toISOString(),
        _source: 'gary'
      };
    } catch (error) {
      console.error('Error enhancing picks collection with Gary\'s personality:', error);
      return { picks };
    }
  }
}

module.exports = GaryPersonalityModule;
