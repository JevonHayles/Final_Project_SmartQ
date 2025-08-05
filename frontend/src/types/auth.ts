/**
 * @fileoverview Authentication-related TypeScript interfaces and types
 * @description Defines all types used for user authentication, form validation,
 * and authentication state management throughout the application.
 */

/** Form data structure for user login */
export interface LoginFormData {
  /** User's email address */
  email: string;
  /** User's password */
  password: string;
}

/** Form data structure for user registration */
export interface SignupFormData {
  /** User's first name */
  firstName: string;
  /** User's last name */
  lastName: string;
  /** User's email address */
  email: string;
  /** User's chosen password */
  password: string;
  /** Password confirmation for validation */
  confirmPassword: string;
  /** Type of user account being created */
  userType: 'staff' | 'visitor';
}

/** Mock credentials structure for testing authentication */
export interface MockCredentials {
  /** User's email address */
  email: string;
  /** User's password */
  password: string;
  /** Type of user account */
  type: 'staff' | 'visitor';
}
export interface FormErrors {
/** Form validation errors object */
  /** Dynamic error messages keyed by field name */
  [key: string]: string;
}

/** Authentication state management */
export interface AuthState {
  /** Whether authentication request is in progress */
  isLoading: boolean;
  /** Current authentication error message, if any */
  error: string | null;
  /** Whether user is currently authenticated */
  isAuthenticated: boolean;
}

/** Authentication form mode */
export type AuthMode = 'login' | 'signup';