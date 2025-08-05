/**
 * @fileoverview Authentication API service
 * @description Handles user authentication, registration, and session management
 */

import { apiClient, ApiResponse } from './api';
import { LoginFormData, SignupFormData } from '../types/auth';
import { User } from '../types/appointment';

/** Login response data structure */
export interface LoginResponse {
  /** JWT authentication token */
  token: string;
  /** User information */
  user: User & {
    /** User type for role-based access */
    userType: 'visitor' | 'staff';
  };
  /** Token expiration timestamp */
  expiresAt: string;
}

/** Registration response data structure */
export interface RegisterResponse {
  /** JWT authentication token */
  token: string;
  /** Created user information */
  user: User & {
    /** User type for role-based access */
    userType: 'visitor' | 'staff';
  };
  /** Success message */
  message: string;
}

/** Password change request data */
export interface ChangePasswordData {
  /** Current password */
  currentPassword: string;
  /** New password */
  newPassword: string;
  /** New password confirmation */
  confirmPassword: string;
}

/**
 * Authentication service class
 */
export class AuthService {
  /**
   * Authenticates user with email and password
   * @param credentials - Login form data
   * @returns Promise resolving to login response
   * 
   * @example
   * const response = await authService.login({
   *   email: 'user@example.com',
   *   password: 'password123'
   * });
   */
  async login(credentials: LoginFormData): Promise<ApiResponse<LoginResponse>> {
    try {
      console.log('🔐 Attempting login with:', { email: credentials.email, password: '[HIDDEN]' });
      const response = await apiClient.post<LoginResponse>('/auth/login', credentials);
      
      console.log('📡 Login API response:', response);
      
      // Set auth token for subsequent requests
      if (response.success && response.data?.token) {
        apiClient.setAuthToken(response.data.token);
        this.storeAuthToken(response.data.token);
        console.log('✅ Login successful, token stored, user type:', response.data.user.userType);
      } else {
        console.log('❌ Login failed:', response.error?.message);
      }
      
      return response;
    } catch (error) {
      console.error('Login API call failed:', error);
      throw error;
    }
  }

  /**
   * Registers a new user account
   * @param userData - Registration form data
   * @returns Promise resolving to registration response
   * 
   * @example
   * const response = await authService.register({
   *   firstName: 'John',
   *   lastName: 'Doe',
   *   email: 'john@example.com',
   *   password: 'password123',
   *   confirmPassword: 'password123',
   *   userType: 'visitor'
   * });
   */
  async register(userData: SignupFormData): Promise<ApiResponse<RegisterResponse>> {
    try {
      const response = await apiClient.post<RegisterResponse>('/auth/register', userData);
      
      // Set auth token for subsequent requests
      if (response.success && response.data?.token) {
        apiClient.setAuthToken(response.data.token);
        this.storeAuthToken(response.data.token);
      }
      
      return response;
    } catch (error) {
      console.error('Register API call failed:', error);
      throw error;
    }
  }

  /**
   * Logs out the current user
   * @returns Promise resolving to logout response
   */
  async logout(): Promise<ApiResponse<void>> {
    try {
      const response = await apiClient.post<void>('/auth/logout');
      
      // Clear auth token
      apiClient.clearAuthToken();
      this.clearAuthToken();
      
      return response;
    } catch (error) {
      console.error('Logout API call failed:', error);
      // Clear auth token even if logout fails
      apiClient.clearAuthToken();
      this.clearAuthToken();
      throw error;
    }
  }

  /**
   * Gets current user information
   * @returns Promise resolving to user data
   */
  async getCurrentUser(): Promise<ApiResponse<User>> {
    try {
      return await apiClient.get<User>('/auth/me');
    } catch (error) {
      console.error('Get current user API call failed:', error);
      throw error;
    }
  }

  /**
   * Changes user password
   * @param passwordData - Password change data
   * @returns Promise resolving to success response
   */
  async changePassword(passwordData: ChangePasswordData): Promise<ApiResponse<void>> {
    return apiClient.put<void>('/auth/password', passwordData);
  }

  /**
   * Refreshes the authentication token
   * @returns Promise resolving to new token
   */
  async refreshToken(): Promise<ApiResponse<{ token: string; expiresAt: string }>> {
    const response = await apiClient.post<{ token: string; expiresAt: string }>('/auth/refresh');
    
    if (response.success && response.data?.token) {
      apiClient.setAuthToken(response.data.token);
      this.storeAuthToken(response.data.token);
    }
    
    return response;
  }

  /**
   * Stores authentication token in localStorage
   * @param token - JWT token to store
   */
  private storeAuthToken(token: string): void {
    localStorage.setItem('auth_token', token);
  }

  /**
   * Retrieves stored authentication token
   * @returns Stored token or null if not found
   */
  getStoredToken(): string | null {
    return localStorage.getItem('auth_token');
  }

  /**
   * Clears stored authentication token
   */
  private clearAuthToken(): void {
    localStorage.removeItem('auth_token');
  }

  /**
   * Initializes auth service with stored token
   */
  initialize(): void {
    const token = this.getStoredToken();
    if (token) {
      apiClient.setAuthToken(token);
    }
  }

  /**
   * Checks if user is currently authenticated
   * @returns True if user has valid token
   */
  isAuthenticated(): boolean {
    return !!this.getStoredToken();
  }
}

/** Default auth service instance */
export const authService = new AuthService();