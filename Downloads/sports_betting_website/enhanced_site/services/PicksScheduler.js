// Scheduler for Gary's Daily Picks
// This module handles the automated scheduling of daily pick generation

const cron = require('node-cron');
const { SportsBettingAlgorithm } = require('./betting_algorithm');

class PicksScheduler {
  constructor(config = {}) {
    this.config = {
      oddsApiKey: config.oddsApiKey || process.env.ODDS_API_KEY || 'YOUR_ODDS_API_KEY',
      deepSeekApiKey: config.deepSeekApiKey || process.env.DEEPSEEK_API_KEY || 'sk-e152033b0df24da6ad23ae1f0eeb3c99',
      initialBankroll: config.initialBankroll || 100000,
      pickCount: config.pickCount || 3, // Changed from 5 to 3 picks as per requirements
      cronSchedule: config.cronSchedule || '0 9 * * *', // Default: 9am daily
      ...config
    };
    
    this.algorithm = new SportsBettingAlgorithm({
      oddsApiKey: this.config.oddsApiKey,
      deepSeekApiKey: this.config.deepSeekApiKey,
      initialBankroll: this.config.initialBankroll,
      pickCount: this.config.pickCount
    });
    
    this.job = null;
    this.lastRunTime = null;
    this.lastGeneratedPicks = null;
    this.isRunning = false;
  }

  /**
   * Start the scheduler
   * @returns {boolean} Success status
   */
  start() {
    try {
      console.log(`Starting picks scheduler with schedule: ${this.config.cronSchedule}`);
      
      // Schedule the job
      this.job = cron.schedule(this.config.cronSchedule, async () => {
        await this.generateDailyPicks();
      });
      
      console.log('Picks scheduler started successfully');
      return true;
    } catch (error) {
      console.error('Error starting picks scheduler:', error);
      return false;
    }
  }
  
  /**
   * Stop the scheduler
   * @returns {boolean} Success status
   */
  stop() {
    try {
      if (this.job) {
        this.job.stop();
        console.log('Picks scheduler stopped');
      }
      return true;
    } catch (error) {
      console.error('Error stopping picks scheduler:', error);
      return false;
    }
  }
  
  /**
   * Generate daily picks
   * @returns {Promise<Array>} Generated picks
   */
  async generateDailyPicks() {
    try {
      if (this.isRunning) {
        console.log('Pick generation already in progress, skipping');
        return null;
      }
      
      this.isRunning = true;
      console.log('Generating daily picks...');
      
      // Generate picks using the algorithm
      const picks = await this.algorithm.generate_betting_recommendations();
      
      // Update state
      this.lastRunTime = new Date();
      this.lastGeneratedPicks = picks;
      this.isRunning = false;
      
      console.log(`Generated ${picks.length} daily picks successfully`);
      
      // Store picks in database or file system
      await this.storePicks(picks);
      
      return picks;
    } catch (error) {
      console.error('Error generating daily picks:', error);
      this.isRunning = false;
      return null;
    }
  }
  
  /**
   * Store picks in database or file system
   * @param {Array} picks - Generated picks
   * @returns {Promise<boolean>} Success status
   */
  async storePicks(picks) {
    try {
      // In a real implementation, this would store picks in a database
      // For now, we'll just log them
      console.log('Storing picks:', JSON.stringify(picks, null, 2));
      
      // Create a record with timestamp
      const record = {
        timestamp: new Date().toISOString(),
        picks
      };
      
      // In a real implementation, we would save this record
      
      return true;
    } catch (error) {
      console.error('Error storing picks:', error);
      return false;
    }
  }
  
  /**
   * Get the last generated picks
   * @returns {Array} Last generated picks
   */
  getLastGeneratedPicks() {
    return this.lastGeneratedPicks;
  }
  
  /**
   * Get the last run time
   * @returns {Date} Last run time
   */
  getLastRunTime() {
    return this.lastRunTime;
  }
  
  /**
   * Run the pick generation immediately
   * @returns {Promise<Array>} Generated picks
   */
  async runNow() {
    return await this.generateDailyPicks();
  }
}

module.exports = PicksScheduler;
