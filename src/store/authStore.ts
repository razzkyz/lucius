import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '../types';
import type { Session } from '@supabase/supabase-js';

interface AuthStore {
  user: User | null;
  session: Session | null;
  setUser: (user: User | null) => void;
  setSession: (session: Session | null) => void;
  logout: () => void;
  isAuthenticated: () => boolean;
  isAdmin: () => boolean;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      session: null,
      
      setUser: (user) => set({ user }),
      
      setSession: (session) => set({ session }),
      
      logout: () => set({ user: null, session: null }),
      
      isAuthenticated: () => !!get().user,
      
      isAdmin: () => get().user?.role === 'admin',
    }),
    {
      name: 'auth-storage',
    }
  )
);
