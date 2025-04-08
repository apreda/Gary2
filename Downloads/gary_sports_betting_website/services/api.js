import axios from 'axios';

// Base URL for API calls
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://gary-sports-betting-api-ce4105dcd55d.herokuapp.com/api';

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
      if (!response.data) {
        throw new Error('No data received from login endpoint');
      }
      return response.data;
    } catch (error) {
      console.error("Login failed:", error.message);
      throw error.response?.data || { message: error.message };
    }
  },
  
  signup: async (username, email, password) => {
    try {
      const response = await apiClient.post('/auth/signup', { username, email, password });
      if (!response.data) {
        throw new Error('No data received from signup endpoint');
      }
      return response.data;
    } catch (error) {
      console.error("Signup failed:", error.message);
      throw error.response?.data || { message: error.message };
    }
  },
  
  getProfile: async () => {
    try {
      const response = await apiClient.get('/auth/me');
      if (!response.data) {
        throw new Error('No profile data received');
      }
      return response.data;
    } catch (error) {
      console.error("Get profile failed:", error.message);
      throw error.response?.data || { message: error.message };
    }
  }
};

// Picks API calls
export const picksAPI = {
  getDailyPicks: async () => {
    try {
      const response = await apiClient.get('/picks/daily');
      if (!response.data) {
        throw new Error('No daily picks data received');
      }
      return response.data;
    } catch (error) {
      console.error("Get daily picks failed:", error.message);
      throw error.response?.data || { message: error.message };
    }
  },
  
  getPick: async (id) => {
    try {
      const response = await apiClient.get(`/picks/${id}`);
      if (!response.data) {
        throw new Error(`No data received for pick id: ${id}`);
      }
      return response.data;
    } catch (error) {
      console.error(`Get pick ${id} failed:`, error.message);
      throw error.response?.data || { message: error.message };
    }
  },
  
  recordDecision: async (pickId, decision) => {
    try {
      const response = await apiClient.post('/picks/decision', { pickId, decision });
      if (!response.data) {
        throw new Error('No data received from record decision endpoint');
      }
      return response.data;
    } catch (error) {
      console.error("Record decision failed:", error.message);
      throw error.response?.data || { message: error.message };
    }
  },
  
  generatePicks: async () => {
    try {
      const response = await apiClient.post('/picks/generate');
      if (!response.data) {
        throw new Error('No data received from generate picks endpoint');
      }
      return response.data;
    } catch (error) {
      console.error("Generate picks failed:", error.message);
      throw error.response?.data || { message: error.message };
    }
  }
};

// BillFold API calls
export const billFoldAPI = {
  getTransactions: async () => {
    try {
      const response = await apiClient.get('/billFold/transactions');
      if (!response.data) {
        throw new Error('No transactions data received');
      }
      return response.data;
    } catch (error) {
      console.error("Get transactions failed:", error.message);
      throw error.response?.data || { message: error.message };
    }
  },
  
  getSummary: async () => {
    try {
      const response = await apiClient.get('/billFold/summary');
      if (!response.data) {
        throw new Error('No summary data received');
      }
      return response.data;
    } catch (error) {
      console.error("Get summary failed:", error.message);
      throw error.response?.data || { message: error.message };
    }
  },
  
  createTransaction: async (transactionData) => {
    try {
      const response = await apiClient.post('/billFold/transactions', transactionData);
      if (!response.data) {
        throw new Error('No data received from create transaction endpoint');
      }
      return response.data;
    } catch (error) {
      console.error("Create transaction failed:", error.message);
      throw error.response?.data || { message: error.message };
    }
  }
};

// Leaderboard API calls
export const leaderboardAPI = {
  getLeaderboard: async (type = 'rider', limit = 10) => {
    try {
      const response = await apiClient.get(`/leaderboard?type=${type}&limit=${limit}`);
      if (!response.data) {
        throw new Error(`No leaderboard data received for type: ${type}`);
      }
      return response.data;
    } catch (error) {
      console.error(`Get leaderboard for ${type} failed:`, error.message);
      throw error.response?.data || { message: error.message };
    }
  },
  
  getUserEntry: async (type = 'rider') => {
    try {
      const response = await apiClient.get(`/leaderboard/me?type=${type}`);
      if (!response.data) {
        throw new Error(`No user entry data received for type: ${type}`);
      }
      return response.data;
    } catch (error) {
      console.error(`Get user entry for ${type} failed:`, error.message);
      throw error.response?.data || { message: error.message };
    }
  },
  
  updatePoints: async (type, points, result) => {
    try {
      const response = await apiClient.post('/leaderboard/update-points', { type, points, result });
      if (!response.data) {
        throw new Error('No data received from update points endpoint');
      }
      return response.data;
    } catch (error) {
      console.error("Update points failed:", error.message);
      throw error.response?.data || { message: error.message };
    }
  }
};

export default {
  auth: authAPI,
  picks: picksAPI,
  billFold: billFoldAPI,
  leaderboard: leaderboardAPI
};
