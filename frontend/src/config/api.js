// API Configuration
export const API_BASE_URL = 'http://localhost:5000/api';

export const API_ENDPOINTS = {
  // Public endpoints
  ANNOUNCEMENTS: '/announcements',
  STAFF: '/staff',
  FOOD_APPLICATIONS: '/food-applications',
  
  // Admin endpoints
  ADMIN_ANNOUNCEMENTS: '/admin/announcements',
  ADMIN_STAFF: '/admin/staff',
  ADMIN_FOOD_APPLICATIONS: '/admin/food-applications',
  ADMIN_LOGIN: '/admin/login',
};

export const API_HEADERS = {
  'Content-Type': 'application/json',
};

export const getAuthHeaders = (token) => ({
  ...API_HEADERS,
  Authorization: `Bearer ${token}`,
}); 