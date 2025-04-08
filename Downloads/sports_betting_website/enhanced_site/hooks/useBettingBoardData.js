// Hook for fetching betting board data
import { useState, useEffect } from 'react';
import axios from 'axios';

export const useBettingBoardData = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/betting-board');
      setData(response.data);
      setLastUpdated(new Date());
      setError(null);
    } catch (err) {
      console.error('Error fetching betting board data:', err);
      setError('Failed to load betting odds. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  // Initial data fetch
  useEffect(() => {
    fetchData();
    
    // Set up polling for updates every 5 minutes
    const intervalId = setInterval(fetchData, 5 * 60 * 1000);
    
    // Clean up interval on unmount
    return () => clearInterval(intervalId);
  }, []);

  // Function to manually refresh data
  const refreshData = () => {
    fetchData();
  };

  return { data, loading, error, lastUpdated, refreshData };
};

export default useBettingBoardData;
