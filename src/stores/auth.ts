import { create } from 'zustand';
import type { Admin } from '@/types';

interface AuthState {
  admin: Admin | null;
  isAuthenticated: boolean;
  setAdmin: (admin: Admin | null) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  admin: null,
  isAuthenticated: false,
  setAdmin: (admin) => set({ admin, isAuthenticated: !!admin }),
  logout: () => {
    localStorage.removeItem('authToken');
    set({ admin: null, isAuthenticated: false });
  },
}));
