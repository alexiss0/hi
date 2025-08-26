import { create } from 'zustand';

const useAnnouncementsStore = create((set, get) => ({
  // State
  announcements: [],
  loading: false,
  error: null,
  
  // Actions
  setLoading: (loading) => set({ loading }),
  
  setError: (error) => set({ error }),
  
  setAnnouncements: (announcements) => {
    // Filter out expired announcements
    const currentDate = new Date();
    const validAnnouncements = announcements.filter(
      announcement => new Date(announcement.expiryDate) > currentDate
    );
    set({ announcements: validAnnouncements });
  },
  
  addAnnouncement: (announcement) => {
    const currentAnnouncements = get().announcements;
    set({ announcements: [announcement, ...currentAnnouncements] });
  },
  
  updateAnnouncement: (id, updatedAnnouncement) => {
    const currentAnnouncements = get().announcements;
    const updatedAnnouncements = currentAnnouncements.map(announcement =>
      announcement._id === id ? updatedAnnouncement : announcement
    );
    set({ announcements: updatedAnnouncements });
  },
  
  deleteAnnouncement: (id) => {
    const currentAnnouncements = get().announcements;
    const filteredAnnouncements = currentAnnouncements.filter(
      announcement => announcement._id !== id
    );
    set({ announcements: filteredAnnouncements });
  },
  
  // Getters
  getAnnouncements: () => get().announcements,
  getLoading: () => get().loading,
  getError: () => get().error,
}));

export default useAnnouncementsStore; 