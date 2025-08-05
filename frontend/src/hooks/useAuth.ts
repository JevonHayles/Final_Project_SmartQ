/**
 * @fileoverview Authentication hook
 * @description Custom hook for managing authentication state and operations
 */

import { useState, useEffect, useCallback } from 'react';
import { authService, LoginResponse } from '../services/auth';
import { LoginFormData, SignupFormData } from '../types/auth';
import { User } from '../types/appointment';

/** Authentication hook state */
interface UseAuthState {
  /** Current user information */
  user: (User & { userType: 'visitor' | 'staff' }) | null;
  /** Whether user is authenticated */
  isAuthenticated: boolean;
  /** Whether authentication request is in progress */
  isLoading: boolean;
  /** Current error message */
  error: string | null;
}

/** Authentication hook return type */
interface UseAuthReturn extends UseAuthState {
  /** Login function */
  login: (credentials: LoginFormData) => Promise<void>;
  /** Register function */
  register: (userData: SignupFormData) => Promise<void>;
  /** Logout function */
  logout: () => Promise<void>;
  /** Clear error function */
  clearError: () => void;
  /** Refresh user data function */
  refreshUser: () => Promise<void>;
}

/**
 * Custom hook for authentication management
 * 
 * @returns Authentication state and functions
 * 
 * @example
 * const { user, isAuthenticated, login, logout, error } = useAuth();
 * 
 * const handleLogin = async (credentials) => {
 *   try {
 *     await login(credentials);
 *     // User is now logged in
 *   } catch (error) {
 *     // Handle login error
 *   }
 * };
 */
export const useAuth = (): UseAuthReturn => {
  const [state, setState] = useState<UseAuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: false,
    error: null,
  });

  /**
   * Initializes authentication state on mount
   */
  useEffect(() => {
    const initializeAuth = async () => {
      const token = authService.getStoredToken();
      if (token) {
        setState(prev => ({ ...prev, isLoading: true }));
        
        try {
          authService.initialize();
          const response = await authService.getCurrentUser();
          
          if (response.success && response.data) {
            setState(prev => ({
              ...prev,
              user: response.data as User & { userType: 'visitor' | 'staff' },
              isAuthenticated: true,
              isLoading: false,
              error: null,
            }));
          } else {
            // Invalid token, clear it
            await authService.logout();
            setState(prev => ({
              ...prev,
              user: null,
              isAuthenticated: false,
              isLoading: false,
              error: null,
            }));
          }
        } catch (error) {
          // Token is invalid, clear it
          await authService.logout();
          setState(prev => ({
            ...prev,
            user: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,
          }));
        }
      }
    };

    initializeAuth();
  }, []);

  /**
   * Logs in a user with credentials
   */
  const login = useCallback(async (credentials: LoginFormData): Promise<void> => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const response = await authService.login(credentials);
      
      if (response.success && response.data) {
        console.log('✅ Login successful, user data:', response.data.user);
        setState(prev => ({
          ...prev,
          user: response.data!.user,
          isAuthenticated: true,
          isLoading: false,
          error: null,
        }));
      } else {
        console.log('❌ Login failed:', response.error?.message);
        setState(prev => ({
          ...prev,
          isLoading: false,
          error: response.error?.message || 'Invalid email or password',
        }));
        throw new Error(response.error?.message || 'Invalid email or password');
      }
    } catch (error: any) {
      console.error('🚨 Login error:', error);
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error.message || 'Invalid email or password',
      }));
      throw error;
    }
  }, []);

  /**
   * Registers a new user
   */
  const register = useCallback(async (userData: SignupFormData): Promise<void> => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const response = await authService.register(userData);
      
      if (response.success && response.data) {
        console.log('✅ Registration successful, user data:', response.data.user);
        setState(prev => ({
          ...prev,
          user: response.data!.user,
          isAuthenticated: true,
          isLoading: false,
          error: null,
        }));
      } else {
        console.log('❌ Registration failed:', response.error?.message);
        setState(prev => ({
          ...prev,
          isLoading: false,
          error: response.error?.message || 'Registration failed',
        }));
        throw new Error(response.error?.message || 'Registration failed');
      }
    } catch (error: any) {
      console.error('🚨 Registration error:', error);
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error.message || 'Registration failed',
      }));
      throw error;
    }
  }, []);

  /**
   * Logs out the current user
   */
  const logout = useCallback(async (): Promise<void> => {
    setState(prev => ({ ...prev, isLoading: true }));

    try {
      await authService.logout();
      setState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      });
    } catch (error: any) {
      // Even if logout fails on server, clear local state
      setState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      });
    }
  }, []);

  /**
   * Clears the current error
   */
  const clearError = useCallback((): void => {
    setState(prev => ({ ...prev, error: null }));
  }, []);

  /**
   * Refreshes current user data
   */
  const refreshUser = useCallback(async (): Promise<void> => {
    if (!state.isAuthenticated) return;

    setState(prev => ({ ...prev, isLoading: true }));

    try {
      const response = await authService.getCurrentUser();
      
      if (response.success && response.data) {
        setState(prev => ({
          ...prev,
          user: response.data as User & { userType: 'visitor' | 'staff' },
          isLoading: false,
          error: null,
        }));
      } else {
        setState(prev => ({
          ...prev,
          isLoading: false,
          error: response.error?.message || 'Failed to refresh user data',
        }));
      }
    } catch (error: any) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error.message || 'Failed to refresh user data',
      }));
    }
  }, [state.isAuthenticated]);

  return {
    ...state,
    login,
    register,
    logout,
    clearError,
    refreshUser,
  };
};