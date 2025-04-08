// API endpoint for initializing the picks scheduler
import PicksScheduler from '../../services/PicksScheduler';

// Singleton instance of the scheduler
let schedulerInstance = null;

export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  try {
    const { action } = req.body;

    if (!action) {
      return res.status(400).json({ 
        success: false, 
        message: 'Missing required parameter: action' 
      });
    }

    // Initialize scheduler if not already initialized
    if (!schedulerInstance) {
      schedulerInstance = new PicksScheduler({
        oddsApiKey: process.env.ODDS_API_KEY || 'YOUR_ODDS_API_KEY',
        deepSeekApiKey: process.env.DEEPSEEK_API_KEY || 'sk-e152033b0df24da6ad23ae1f0eeb3c99',
        initialBankroll: 100000,
        pickCount: 3, // Changed from 5 to 3 picks as per requirements
        cronSchedule: '0 9 * * *' // 9am daily
      });
    }

    let result = null;

    // Handle different actions
    switch (action) {
      case 'start':
        result = schedulerInstance.start();
        break;
      case 'stop':
        result = schedulerInstance.stop();
        break;
      case 'run_now':
        result = await schedulerInstance.runNow();
        break;
      case 'get_status':
        result = {
          isRunning: schedulerInstance.isRunning,
          lastRunTime: schedulerInstance.getLastRunTime(),
          lastGeneratedPicks: schedulerInstance.getLastGeneratedPicks()
        };
        break;
      default:
        return res.status(400).json({
          success: false,
          message: `Invalid action: ${action}. Valid actions are: start, stop, run_now, get_status`
        });
    }

    // Return result
    res.status(200).json({
      success: true,
      action,
      result
    });
  } catch (error) {
    console.error('Error handling scheduler action:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to handle scheduler action',
      message: error.message
    });
  }
}
