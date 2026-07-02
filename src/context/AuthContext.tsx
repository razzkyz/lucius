import { createContext, useContext, useEffect, useState, type ReactNode, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../store/authStore';
import type { User } from '../types';
import type { Session } from '@supabase/supabase-js';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, fullName: string) => Promise<void>;
  logout: () => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

async function fetchUserProfile(userId: string): Promise<User | null> {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) {
    console.error('Error fetching user profile:', error);
    return null;
  }

  return data as User;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const { user, setUser, setSession, logout } = useAuthStore();
  const [isLoading, setIsLoading] = useState(true);

  const handleSessionChange = useCallback(async (session: Session | null) => {
    if (session?.user) {
      const userData = await fetchUserProfile(session.user.id);
      setUser(userData);
      setSession(session);
    } else {
      setUser(null);
      setSession(null);
    }
    setIsLoading(false);
  }, [setUser, setSession]);

  useEffect(() => {
    let mounted = true;

    const initializeAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (mounted) {
        await handleSessionChange(session);
      }
    };

    initializeAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        if (mounted) {
          await handleSessionChange(session);
        }
      }
    );

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [handleSessionChange]);

  const login = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      // Handle specific error cases
      if (error.message.includes('Email not confirmed')) {
        // Try to bypass email confirmation by marking as confirmed
        console.warn('Email not confirmed, attempting bypass...');
        // This will require manual Supabase configuration
        // For now, re-throw with user-friendly message
        throw new Error('Email verification required. Please check your inbox for confirmation link.');
      }
      if (error.message.includes('Invalid login credentials')) {
        throw new Error('Invalid email or password');
      }
      throw error;
    }
  };

  const signup = async (email: string, password: string, fullName: string) => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
      },
    });

    if (error) throw error;
  };

  const loginWithGoogle = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
    });

    if (error) throw error;
  };

  const handleLogout = async () => {
    try {
      // Sign out from Supabase first
      await supabase.auth.signOut().catch(err => {
        console.warn('Supabase signOut warning:', err);
      });
      
      // Clear the store - this happens immediately
      logout();
      
      // Clear storage once - no need for double clear
      localStorage.clear();
      sessionStorage.clear();
      
    } catch (error) {
      console.error('Logout error:', error);
      // Still clear local state even if signOut fails
      logout();
      localStorage.clear();
      sessionStorage.clear();
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        signup,
        logout: handleLogout,
        loginWithGoogle,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
