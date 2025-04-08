// API endpoint for updating wallet with bet results
import { SportsBettingAlgorithm } from '../../services/betting_algorithm';

export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  try {
    const { betId, isWin, walletData } = req.body;

    if (!betId || isWin === undefined || !walletData) {
      return res.status(400).json({ 
        success: false, 
        message: 'Missing required parameters: betId, isWin, walletData' 
      });
    }

    // Initialize the algorithm
    const algorithm = new SportsBettingAlgorithm();

    // Update wallet with bet result
    const updatedWallet = algorithm.updateWalletWithResult(
      req.body.bet,
      isWin,
      walletData
    );

    // Return updated wallet data
    res.status(200).json({
      success: true,
      walletData: updatedWallet
    });
  } catch (error) {
    console.error('Error updating wallet:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update wallet',
      message: error.message
    });
  }
}
