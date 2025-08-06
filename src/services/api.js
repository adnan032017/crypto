import axios from "axios";

const API_BASE_URL =
  process.env.REACT_APP_API_URL || "http://localhost:5000/api";

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// Auth API calls
export const authAPI = {
  register: (userData) => api.post("/auth/register", userData),
  login: (credentials) => api.post("/auth/login", credentials),
  getCurrentUser: () => api.get("/auth/me"),
  updateProfile: (userData) => api.put("/auth/profile", userData),
};

// Portfolio API calls
export const portfolioAPI = {
  getPortfolio: () => api.get("/portfolio"),
  addHolding: (holdingData) => api.post("/portfolio/holdings", holdingData),
  updateHolding: (id, holdingData) =>
    api.put(`/portfolio/holdings/${id}`, holdingData),
  deleteHolding: (id) => api.delete(`/portfolio/holdings/${id}`),
  getAnalytics: () => api.get("/portfolio/analytics"),
  getPerformance: (period) =>
    api.get(`/portfolio/performance?period=${period}`),
};

// Trading API calls
export const tradingAPI = {
  getTrades: () => api.get("/trade"),
  executeTrade: (tradeData) => api.post("/trade", tradeData),
  getTradeHistory: () => api.get("/trade/history"),
  getOpenOrders: () => api.get("/trade/orders"),
  cancelOrder: (orderId) => api.delete(`/trade/orders/${orderId}`),
};

// Price API calls
export const priceAPI = {
  getPrices: () => api.get("/prices"),
  getPrice: (symbol) => api.get(`/prices/${symbol}`),
  getHistoricalData: (symbol, interval) =>
    api.get(`/prices/${symbol}/history?interval=${interval}`),
};

export default api;
