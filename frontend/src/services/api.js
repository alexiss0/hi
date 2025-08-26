import axios from 'axios';
import { API_BASE_URL, API_HEADERS, getAuthHeaders } from '../config/api.js';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: API_HEADERS,
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth-storage') 
      ? JSON.parse(localStorage.getItem('auth-storage')).state.token 
      : null;
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('auth-storage');
      window.location.href = '/admin/login';
    }
    return Promise.reject(error);
  }
);

export default api; 