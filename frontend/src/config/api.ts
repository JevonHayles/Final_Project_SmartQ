/**
 * @fileoverview API configuration and environment setup
 * @description Centralized configuration for API endpoints and environment variables
 */

/**
 * API configuration object containing all endpoint URLs and settings
 */
export const API_CONFIG = {
  /** Base URL for all API requests */
  BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  
  /** WebSocket URL for real-time updates */
  WS_URL: import.meta.env.VITE_WS_URL || 'ws://localhost:8000/ws',
  
  /** Request timeout in milliseconds */
  TIMEOUT: 10000,
  
  /** Default headers for all requests */
  DEFAULT_HEADERS: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  
  /** Environment flag */
  IS_DEVELOPMENT: import.meta.env.VITE_NODE_ENV === 'development',
  
  /** Debug logging flag */
  DEBUG: true, // Always enable debug logging for now
} as const;

/**
 * API endpoints configuration
 */
export const ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    ME: '/auth/me',
    REFRESH: '/auth/refresh',
  },
  
  // Appointments
  APPOINTMENTS: {
    BASE: '/appointments',
    RESCHEDULE: (id: string) => `/appointments/${id}/reschedule`,
    QUEUE_STATUS: (id: string) => `/appointments/${id}/queue-status`,
    UPCOMING: '/appointments/upcoming',
  },
  
  // Queue Management
  QUEUE: {
    BASE: '/queue',
    STATS: '/queue/stats',
    WALK_IN: '/queue/walk-in',
    STATUS: (id: string) => `/queue/${id}/status`,
    COMPLETE: (id: string) => `/queue/${id}/complete`,
    CALL_NEXT: '/queue/call-next',
  },
  
  // Analytics
  ANALYTICS: {
    DASHBOARD: '/analytics/dashboard',
    DAILY: '/analytics/daily',
    WEEKLY: '/analytics/weekly',
    MONTHLY: '/analytics/monthly',
    EXPORT: '/analytics/export',
  },
  
  // Locations
  LOCATIONS: {
    PARISHES: '/parishes',
    BRANCHES: '/branches',
    SERVICES: '/services',
    TIME_SLOTS: '/time-slots',
  },
} as const;

/**
 * Utility function to build full API URL
 * @param endpoint - API endpoint path
 * @returns Full API URL
 */
export const buildApiUrl = (endpoint: string): string => {
  return `${API_CONFIG.BASE_URL}${endpoint}`;
};

/**
 * Utility function to log API calls in development
 * @param method - HTTP method
 * @param url - Request URL
 * @param data - Request data (optional)
 */
export const logApiCall = (method: string, url: string, data?: any): void => {
  if (API_CONFIG.DEBUG && API_CONFIG.IS_DEVELOPMENT) {
    console.group(`🌐 API ${method.toUpperCase()}: ${url}`);
    if (data) console.log('📤 Request Data:', data);
    console.groupEnd();
  }
};