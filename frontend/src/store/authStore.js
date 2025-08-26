import { create } from 'zustand';

const useAuthStore = create((set, get) => ({
  // State
  isAuthenticated: false,
  admin: null,
  token: null,
  
  // Actions
  login: (adminData, token) => {
    set({
      isAuthenticated: true,
      admin: adminData,
      token: token,
    });
  },
  
  logout: () => {
    set({
      isAuthenticated: false,
      admin: null,
      token: null,
    });
  },
  
  updateAdmin: (adminData) => {
    set({ admin: adminData });
  },
  
  // Getters
  getToken: () => get().token,
  getAdmin: () => get().admin,
  getIsAuthenticated: () => get().isAuthenticated,
}));

export default useAuthStore; 