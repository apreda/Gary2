import axios from 'axios';

// Base URL for API calls
const API_BASE_URL = 'https://gary-sports-betting-api-ce4105dcd55d.herokuapp.com';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add request interceptor to include auth token
apiClient.interceptors.request.use(
  (config) => {
    // Get token from localStorage if available
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth API calls
export const authAPI = {
  login: async (email, password) => {
    try {
      const response = await apiClient.post('/auth/login', { email, password });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
  
  signup: async (username, email, password) => {
    try {
      const response = await apiClient.post('/auth/signup', { username, email, password });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
  
  getProfile: async () => {
    try {
      const response = await apiClient.get('/auth/me');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }
};

// Picks API calls
export const picksAPI = {
  getDailyPicks: async () => {
    try {
      const response = await apiClient.get('/picks/daily');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
  
  getPick: async (id) => {
    try {
      const response = await apiClient.get(`/picks/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
  
  recordDecision: async (pickId, decision) => {
    try {
      const response = await apiClient.post('/picks/decision', { pickId, decision });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
  
  generatePicks: async () => {
    try {
      const response = await apiClient.post('/picks/generate');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }
};

// BillFold API calls
export const billFoldAPI = {
  getTransactions: async () => {
    try {
      const response = await apiClient.get('/billFold/transactions');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
  
  getSummary: async () => {
    try {
      const response = await apiClient.get('/billFold/summary');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
  
  createTransaction: async (transactionData) => {
    try {
      const response = await apiClient.post('/billFold/transactions', transactionData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }
};

// Leaderboard API calls
export const leaderboardAPI = {
  getLeaderboard: async (type = 'rider', limit = 10) => {
    try {
      const response = await apiClient.get(`/leaderboard?type=${type}&limit=${limit}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
  
  getUserEntry: async (type = 'rider') => {
    try {
      const response = await apiClient.get(`/leaderboard/me?type=${type}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
  
  updatePoints: async (type, points, result) => {
    try {
      const response = await apiClient.post('/leaderboard/update-points', { type, points, result });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }
};

export default {
  auth: authAPI,
  picks: picksAPI,
  billFold: billFoldAPI,
  leaderboard: leaderboardAPI
};
