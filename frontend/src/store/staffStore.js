import { create } from 'zustand';

const useStaffStore = create((set, get) => ({
  // State
  staff: [],
  loading: false,
  error: null,
  
  // Actions
  setLoading: (loading) => set({ loading }),
  
  setError: (error) => set({ error }),
  
  setStaff: (staff) => set({ staff }),
  
  addStaff: (staffMember) => {
    const currentStaff = get().staff;
    set({ staff: [staffMember, ...currentStaff] });
  },
  
  updateStaff: (id, updatedStaff) => {
    const currentStaff = get().staff;
    const updatedStaffList = currentStaff.map(member =>
      member._id === id ? updatedStaff : member
    );
    set({ staff: updatedStaffList });
  },
  
  deleteStaff: (id) => {
    const currentStaff = get().staff;
    const filteredStaff = currentStaff.filter(
      member => member._id !== id
    );
    set({ staff: filteredStaff });
  },
  
  // Getters
  getStaff: () => get().staff,
  getLoading: () => get().loading,
  getError: () => get().error,
}));

export default useStaffStore; 