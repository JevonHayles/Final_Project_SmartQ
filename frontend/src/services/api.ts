/**
 * @fileoverview Base API service configuration
 * @description Provides base HTTP client configuration and common API utilities
 */

import { API_CONFIG, buildApiUrl, logApiCall } from '../config/api';

/** Base API response structure */
export interface ApiResponse<T = any> {
  /** Whether the request was successful */
  success: boolean;
  /** Response data payload */
  data?: T;
  /** Success or error message */
  message?: string;
  /** Error details if request failed */
  error?: {
    /** Error code for programmatic handling */
    code: string;
    /** Human-readable error message */
    message: string;
    /** Additional error details */
    details?: Record<string, any>;
  };
}

/** API error class for structured error handling */
export class ApiError extends Error {
  constructor(
    public code: string,
    message: string,
    public details?: Record<string, any>
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

/** Base API configuration */
// Moved to src/config/api.ts for centralized configuration

/**
 * Base HTTP client class with common functionality
 */
export class ApiClient {
  private baseUrl: string;
  private defaultHeaders: Record<string, string>;

  constructor(baseUrl: string = API_CONFIG.BASE_URL) {
    this.baseUrl = baseUrl;
    this.defaultHeaders = { ...API_CONFIG.DEFAULT_HEADERS };
  }

  /**
   * Sets the authorization token for authenticated requests
   * @param token - JWT token
   */
  setAuthToken(token: string): void {
    this.defaultHeaders['Authorization'] = `Bearer ${token}`;
  }

  /**
   * Removes the authorization token
   */
  clearAuthToken(): void {
    delete this.defaultHeaders['Authorization'];
  }

  /**
   * Makes an HTTP request with error handling
   * @param endpoint - API endpoint path
   * @param options - Fetch options
   * @returns Promise resolving to API response
   */
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = buildApiUrl(endpoint);
    
    // Log API call in development
    logApiCall(options.method || 'GET', url, options.body);
    
    console.log('🌐 Making API request to:', url);
    console.log('🔧 Request options:', options);
    
    const config: RequestInit = {
      ...options,
      headers: {
        ...this.defaultHeaders,
        ...options.headers,
      },
    };

    try {
      const response = await fetch(url, config);
      console.log('📡 Response status:', response.status);
      
      const data = await response.json();
      console.log('📦 Response data:', data);

      if (!response.ok) {
        console.error('❌ API Error:', data);
        throw new ApiError(
          data.error?.code || 'API_ERROR',
          data.error?.message || 'An error occurred',
          data.error?.details
        );
      }

      return data;
    } catch (error) {
      console.error('🚨 Network/Parse Error:', error);
      if (error instanceof ApiError) {
        throw error;
      }
      
      throw new ApiError(
        'NETWORK_ERROR',
        'Network request failed',
        { originalError: error }
      );
    }
  }

  /**
   * Makes a GET request
   * @param endpoint - API endpoint path
   * @param params - Query parameters
   * @returns Promise resolving to API response
   */
  async get<T>(endpoint: string, params?: Record<string, any>): Promise<ApiResponse<T>> {
    const url = params ? `${endpoint}?${new URLSearchParams(params)}` : endpoint;
    return this.request<T>(url, { method: 'GET' });
  }

  /**
   * Makes a POST request
   * @param endpoint - API endpoint path
   * @param data - Request body data
   * @returns Promise resolving to API response
   */
  async post<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  /**
   * Makes a PUT request
   * @param endpoint - API endpoint path
   * @param data - Request body data
   * @returns Promise resolving to API response
   */
  async put<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  /**
   * Makes a DELETE request
   * @param endpoint - API endpoint path
   * @returns Promise resolving to API response
   */
  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }
}

/** Default API client instance */
export const apiClient = new ApiClient();