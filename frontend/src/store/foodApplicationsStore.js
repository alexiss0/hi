import { create } from 'zustand';

const useFoodApplicationsStore = create((set, get) => ({
  // State
  applications: [],
  loading: false,
  error: null,
  
  // Actions
  setLoading: (loading) => set({ loading }),
  
  setError: (error) => set({ error }),
  
  setApplications: (applications) => set({ applications }),
  
  addApplication: (application) => {
    const currentApplications = get().applications;
    set({ applications: [application, ...currentApplications] });
  },
  
  updateApplication: (id, updatedApplication) => {
    const currentApplications = get().applications;
    const updatedApplications = currentApplications.map(app =>
      app._id === id ? updatedApplication : app
    );
    set({ applications: updatedApplications });
  },
  
  deleteApplication: (id) => {
    const currentApplications = get().applications;
    const filteredApplications = currentApplications.filter(
      app => app._id !== id
    );
    set({ applications: filteredApplications });
  },
  
  // Getters
  getApplications: () => get().applications,
  getLoading: () => get().loading,
  getError: () => get().error,
}));

export default useFoodApplicationsStore; 