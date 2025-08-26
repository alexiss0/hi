import api from './api.js';
import { API_ENDPOINTS } from '../config/api.js';

export const staffService = {
  // Get all public staff
  getStaff: async () => {
    try {
      const response = await api.get(API_ENDPOINTS.STAFF);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Admin: Get all staff
  getAdminStaff: async () => {
    try {
      const response = await api.get(API_ENDPOINTS.ADMIN_STAFF);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Admin: Create staff member
  createStaff: async (staffData) => {
    try {
      const response = await api.post(API_ENDPOINTS.ADMIN_STAFF, staffData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Admin: Update staff member
  updateStaff: async (id, staffData) => {
    try {
      const response = await api.put(`${API_ENDPOINTS.ADMIN_STAFF}/${id}`, staffData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Admin: Delete staff member
  deleteStaff: async (id) => {
    try {
      const response = await api.delete(`${API_ENDPOINTS.ADMIN_STAFF}/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
}; 