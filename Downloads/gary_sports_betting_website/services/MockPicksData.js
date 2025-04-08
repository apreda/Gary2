// Mock data for fallback when API is unavailable
export const mockPickData = {
  NBA: {
    Spread: {
      matchup: "Lakers vs Warriors",
      pick: "Lakers -4.5",
      odds: "-110",
      confidence: 8.5,
      analysis: "The Lakers have been dominant at home this season, covering the spread in 7 of their last 10 games against teams like the Warriors. With LeBron James playing at an elite level, I expect them to cover this spread easily.",
      expectedValue: 1.8,
      unitSize: 1.5,
      recentTrend: "up",
      trendStrength: 4,
      publicPercentage: 65
    },
    Moneyline: {
      matchup: "Celtics vs Bucks",
      pick: "Bucks ML (+135)",
      odds: "+135",
      confidence: 7.2,
      analysis: "While the Celtics are favored, the Bucks have been undervalued by the market. They've won 4 of their last 10 as underdogs, and Giannis Antetokounmpo matches up well against the Celtics' defense. This is a great value play.",
      expectedValue: 2.1,
      unitSize: 1.0,
      recentTrend: "up",
      trendStrength: 3,
      publicPercentage: 40
    },
    "Over/Under": {
      matchup: "Suns vs Nuggets",
      pick: "Under 224.5 (-110)",
      odds: "-110",
      confidence: 8.0,
      analysis: "The defensive matchup between Suns and Nuggets favors a low-scoring game. They've gone under in 8 of their last 10 meetings, and the Suns' recent defensive adjustments should keep this total under.",
      expectedValue: 1.7,
      unitSize: 1.5,
      recentTrend: "down",
      trendStrength: 4,
      publicPercentage: 45
    }
  },
  NFL: {
    Spread: {
      matchup: "Chiefs vs Ravens",
      pick: "Chiefs -3 (-110)",
      odds: "-110",
      confidence: 8.7,
      analysis: "The Chiefs have been excellent against the spread when playing top AFC opponents, covering in 6 of their last 8 games. Patrick Mahomes historically performs well against the Ravens defense, and I expect them to win by at least a field goal.",
      expectedValue: 1.9,
      unitSize: 2.0,
      recentTrend: "up",
      trendStrength: 5,
      publicPercentage: 58
    },
    Moneyline: {
      matchup: "Cowboys vs Eagles",
      pick: "Eagles ML (-150)",
      odds: "-150",
      confidence: 8.3,
      analysis: "The Eagles have won 7 of their last 10 games. With Jalen Hurts in great form, they should handle the Cowboys even as the favorite. Their home field advantage will be significant in this divisional matchup.",
      expectedValue: 1.6,
      unitSize: 1.5,
      recentTrend: "up",
      trendStrength: 4,
      publicPercentage: 62
    },
    "Over/Under": {
      matchup: "Bills vs Bengals",
      pick: "Over 48.5 (-110)",
      odds: "-110",
      confidence: 7.8,
      analysis: "Both the Bills and Bengals have been scoring well lately, averaging a combined 52.3 points in their last 5 matchups. With Josh Allen and Joe Burrow both in great offensive form, I expect this to go over.",
      expectedValue: 1.7,
      unitSize: 1.0,
      recentTrend: "up",
      trendStrength: 3,
      publicPercentage: 55
    }
  },
  MLB: {
    Spread: {
      matchup: "Yankees vs Red Sox",
      pick: "Yankees -1.5 (+120)",
      odds: "+120",
      confidence: 7.5,
      analysis: "The Yankees have dominated the Red Sox this season, winning by multiple runs in 6 of their last 8 meetings. With Gerrit Cole on the mound against a struggling Red Sox lineup, the run line offers great value.",
      expectedValue: 2.0,
      unitSize: 1.0,
      recentTrend: "up",
      trendStrength: 4,
      publicPercentage: 48
    },
    Moneyline: {
      matchup: "Dodgers vs Giants",
      pick: "Dodgers ML (-160)",
      odds: "-160",
      confidence: 8.2,
      analysis: "The Dodgers have won 8 of their last 10 games. With Clayton Kershaw in great form, they should handle the Giants even as the favorite. Their lineup has been producing consistently against left-handed pitching.",
      expectedValue: 1.5,
      unitSize: 1.5,
      recentTrend: "up",
      trendStrength: 4,
      publicPercentage: 65
    },
    "Over/Under": {
      matchup: "Cubs vs Cardinals",
      pick: "Under 8.5 (-110)",
      odds: "-110",
      confidence: 7.9,
      analysis: "The pitching matchup between the Cubs and Cardinals favors a low-scoring game. They've gone under in 7 of their last 10 meetings at Busch Stadium, and both teams have struggled offensively in recent weeks.",
      expectedValue: 1.7,
      unitSize: 1.0,
      recentTrend: "down",
      trendStrength: 3,
      publicPercentage: 42
    }
  }
};

// Helper function to get mock data based on sport, bet type, and risk level
export const getMockPick = (sport, betType, riskLevel) => {
  // Default to NBA and Spread if not found
  const sportData = mockPickData[sport] || mockPickData.NBA;
  const pickData = sportData[betType] || sportData.Spread;
  
  // Adjust confidence and unit size based on risk level
  const riskAdjustments = {
    'Low': { confidenceMod: 1.2, unitSizeMod: 0.8 },
    'Medium': { confidenceMod: 1.0, unitSizeMod: 1.0 },
    'High': { confidenceMod: 0.8, unitSizeMod: 1.3 },
    'Degen': { confidenceMod: 0.6, unitSizeMod: 2.0 }
  };
  
  const adjustment = riskAdjustments[riskLevel] || riskAdjustments.Medium;
  
  return {
    ...pickData,
    confidence: Math.min(10, pickData.confidence * adjustment.confidenceMod),
    unitSize: pickData.unitSize * adjustment.unitSizeMod
  };
};
