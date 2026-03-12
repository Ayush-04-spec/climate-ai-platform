// API service for Climate Advisor AI Backend
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: false, // Changed to false since we removed login requirement
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add CSRF token to requests (only for POST/PUT/DELETE)
api.interceptors.request.use((config) => {
  if (['post', 'put', 'delete', 'patch'].includes(config.method)) {
    const csrfToken = getCookie('csrftoken');
    if (csrfToken) {
      config.headers['X-CSRFToken'] = csrfToken;
    }
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Add response interceptor for better error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// Helper function to get cookie
function getCookie(name) {
  let cookieValue = null;
  if (document.cookie && document.cookie !== '') {
    const cookies = document.cookie.split(';');
    for (let i = 0; i < cookies.length; i++) {
      const cookie = cookies[i].trim();
      if (cookie.substring(0, name.length + 1) === (name + '=')) {
        cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
        break;
      }
    }
  }
  return cookieValue;
}

// Authentication APIs
export const authAPI = {
  register: (userData) => api.post('/users/register/', userData),
  login: (credentials) => api.post('/users/login/', credentials),
  logout: () => api.post('/users/logout/'),
  getProfile: () => api.get('/users/profile/'),
};

// Climate Data APIs
export const climateAPI = {
  getTimeSeries: (params) => api.get('/get_timeseries/', { params }),
  downloadCSV: (params) => {
    const queryString = new URLSearchParams(params).toString();
    window.location.href = `${API_BASE_URL}/download_csv/?${queryString}`;
  },
  generateReport: (params) => api.get('/generate_report/', { params }),
  downloadReport: (filename) => {
    window.location.href = `${API_BASE_URL}/download_report/${filename}/`;
  },
};

// Chatbot APIs
export const chatbotAPI = {
  analyzeLocation: (data) => api.post('/api/chatbot/analyze/', data),
  getRecommendations: (data) => api.post('/api/chatbot/recommendations/', data),
  sendMessage: (data) => api.post('/api/chatbot/chat/', data),
  getChatHistory: (analysisId) => api.get(`/api/chatbot/history/${analysisId}/`),
  getUserAnalyses: () => api.get('/api/chatbot/analyses/'),
};

export default api;
