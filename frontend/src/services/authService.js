import api from './api.js';
import { API_ENDPOINTS } from '../config/api.js';

export const authService = {
  // Admin login
  login: async (credentials) => {
    try {
      const response = await api.post(API_ENDPOINTS.ADMIN_LOGIN, credentials);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Verify token (optional - for checking if token is still valid)
  verifyToken: async () => {
    try {
      const response = await api.get('/admin/verify');
      return response.data;
    } catch (error) {
      throw error;
    }
  },
}; 