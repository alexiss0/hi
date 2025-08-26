import api from './api.js';
import { API_ENDPOINTS } from '../config/api.js';

export const foodApplicationsService = {
  // Submit food application (public)
  submitApplication: async (applicationData) => {
    try {
      const response = await api.post(API_ENDPOINTS.FOOD_APPLICATIONS, applicationData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Admin: Get all food applications
  getAdminApplications: async () => {
    try {
      const response = await api.get(API_ENDPOINTS.ADMIN_FOOD_APPLICATIONS);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Admin: Update application status
  updateApplicationStatus: async (id, statusData) => {
    try {
      const response = await api.put(`${API_ENDPOINTS.ADMIN_FOOD_APPLICATIONS}/${id}`, statusData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Admin: Delete application
  deleteApplication: async (id) => {
    try {
      const response = await api.delete(`${API_ENDPOINTS.ADMIN_FOOD_APPLICATIONS}/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
}; 