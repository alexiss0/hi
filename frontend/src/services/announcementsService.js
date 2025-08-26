import api from './api.js';
import { API_ENDPOINTS } from '../config/api.js';

export const announcementsService = {
  // Get all public announcements
  getAnnouncements: async () => {
    try {
      const response = await api.get(API_ENDPOINTS.ANNOUNCEMENTS);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Admin: Get all announcements
  getAdminAnnouncements: async () => {
    try {
      const response = await api.get(API_ENDPOINTS.ADMIN_ANNOUNCEMENTS);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Admin: Create announcement
  createAnnouncement: async (announcementData) => {
    try {
      const response = await api.post(API_ENDPOINTS.ADMIN_ANNOUNCEMENTS, announcementData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Admin: Update announcement
  updateAnnouncement: async (id, announcementData) => {
    try {
      const response = await api.put(`${API_ENDPOINTS.ADMIN_ANNOUNCEMENTS}/${id}`, announcementData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Admin: Delete announcement
  deleteAnnouncement: async (id) => {
    try {
      const response = await api.delete(`${API_ENDPOINTS.ADMIN_ANNOUNCEMENTS}/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
}; 