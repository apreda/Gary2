import { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../contexts/AuthContext';

// Custom hook for fetching daily picks
export const useDailyPicks = () => {
  const [picks, setPicks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPicks = async () => {
      try {
        setLoading(true);
        const response = await api.picks.getDailyPicks();
        setPicks(response.data.picks);
      } catch (err) {
        console.error('Error fetching daily picks:', err);
        setError(err.message || 'Failed to fetch daily picks');
      } finally {
        setLoading(false);
      }
    };

    fetchPicks();
  }, []);

  return { picks, loading, error };
};

// Custom hook for fetching BillFold data
export const useBillFold = () => {
  const { isAuthenticated } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBillFoldData = async () => {
      if (!isAuthenticated) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        
        // Fetch transactions
        const transactionsResponse = await api.billFold.getTransactions();
        setTransactions(transactionsResponse.data.transactions);
        
        // Fetch summary
        const summaryResponse = await api.billFold.getSummary();
        setSummary(summaryResponse.data.summary);
      } catch (err) {
        console.error('Error fetching BillFold data:', err);
        setError(err.message || 'Failed to fetch BillFold data');
      } finally {
        setLoading(false);
      }
    };

    fetchBillFoldData();
  }, [isAuthenticated]);

  // Function to create a new transaction
  const createTransaction = async (transactionData) => {
    try {
      const response = await api.billFold.createTransaction(transactionData);
      
      // Update transactions list
      setTransactions(prevTransactions => [response.data.transaction, ...prevTransactions]);
      
      // Refetch summary to update balances
      const summaryResponse = await api.billFold.getSummary();
      setSummary(summaryResponse.data.summary);
      
      return response.data.transaction;
    } catch (err) {
      console.error('Error creating transaction:', err);
      throw err;
    }
  };

  return { transactions, summary, loading, error, createTransaction };
};

// Custom hook for fetching leaderboard data
export const useLeaderboard = (type = 'rider') => {
  const { isAuthenticated } = useAuth();
  const [leaderboard, setLeaderboard] = useState([]);
  const [userRank, setUserRank] = useState(null);
  const [garyQuote, setGaryQuote] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        setLoading(true);
        
        // Fetch leaderboard
        const response = await api.leaderboard.getLeaderboard(type);
        setLeaderboard(response.data.leaderboard);
        setGaryQuote(response.data.garyQuote);
        
        // Set user rank if available
        if (response.data.userRank) {
          setUserRank(response.data.userRank);
        } else if (isAuthenticated) {
          // Fetch user's entry separately if authenticated
          try {
            const userResponse = await api.leaderboard.getUserEntry(type);
            setUserRank(userResponse.data);
          } catch (userErr) {
            console.error('Error fetching user rank:', userErr);
          }
        }
      } catch (err) {
        console.error('Error fetching leaderboard:', err);
        setError(err.message || 'Failed to fetch leaderboard');
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, [type, isAuthenticated]);

  // Function to update points
  const updatePoints = async (points, result) => {
    try {
      const response = await api.leaderboard.updatePoints(type, points, result);
      
      // Refetch leaderboard and user rank
      const leaderboardResponse = await api.leaderboard.getLeaderboard(type);
      setLeaderboard(leaderboardResponse.data.leaderboard);
      
      if (isAuthenticated) {
        const userResponse = await api.leaderboard.getUserEntry(type);
        setUserRank(userResponse.data);
      }
      
      return response.data.entry;
    } catch (err) {
      console.error('Error updating points:', err);
      throw err;
    }
  };

  return { leaderboard, userRank, garyQuote, loading, error, updatePoints };
};
