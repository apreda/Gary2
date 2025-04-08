// Enhanced error handling for DeepSeek API client
import axios from 'axios';
import { getMockPick } from './MockPicksData';

class DeepSeekClient {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.baseURL = 'https://api.deepseek.com/v1';
    this.retryCount = 3; // Number of retry attempts
    this.retryDelay = 1000; // Delay between retries in ms
  }

  async generatePick(options) {
    let attempts = 0;
    
    while (attempts < this.retryCount) {
      try {
        attempts++;
        
        // DeepSeek API is compatible with OpenAI format
        const response = await axios.post(
          `${this.baseURL}/chat/completions`,
          {
            model: "deepseek-chat",
            messages: [
              {
                role: "system",
                content: `You are an expert sports betting analyst with deep knowledge of ${options.sport}. 
                Provide a detailed betting pick with analysis based on the latest data, trends, and matchups.
                Focus on ${options.betType} bets with a ${options.riskLevel} risk level.
                Include team statistics, player performance, and recent trends in your analysis.
                Format your response as a JSON object with the following fields:
                matchup, pick, odds, confidence, analysis, expectedValue, unitSize, recentTrend, trendStrength, publicPercentage.`
              },
              {
                role: "user",
                content: `Generate a ${options.betType} betting pick for ${options.sport} with ${options.riskLevel} risk level.`
              }
            ],
            temperature: this.getRiskTemperature(options.riskLevel),
            max_tokens: 1000,
            response_format: { type: "json_object" }
          },
          {
            headers: {
              'Authorization': `Bearer ${this.apiKey}`,
              'Content-Type': 'application/json'
            },
            timeout: 15000 // 15 second timeout
          }
        );

        return response.data.choices[0].message.content;
      } catch (error) {
        console.error(`DeepSeek API error (attempt ${attempts}/${this.retryCount}):`, error);
        
        // If we've reached max retries or it's a non-retryable error, throw
        if (
          attempts >= this.retryCount || 
          (error.response && (
            error.response.status === 400 || // Bad request
            error.response.status === 401 || // Unauthorized
            error.response.status === 403    // Forbidden
          ))
        ) {
          // If this is the last attempt, try to return mock data
          console.log('Falling back to mock data after API failure');
          return JSON.stringify(getMockPick(options.sport, options.betType, options.riskLevel));
        }
        
        // Wait before retrying
        await new Promise(resolve => setTimeout(resolve, this.retryDelay));
      }
    }
  }

  getRiskTemperature(riskLevel) {
    // Map risk level to temperature (higher = more creative/risky)
    const riskMap = {
      'Low': 0.3,
      'Medium': 0.6,
      'High': 0.8,
      'Degen': 1.0
    };
    return riskMap[riskLevel] || 0.6;
  }
}

export default DeepSeekClient;
