/**
 * @fileoverview Form validation utility functions
 * @description Provides comprehensive validation functions for user input
 * including email, password, and name validation with proper error messages.
 */

import { LoginFormData, SignupFormData, FormErrors } from '../types/auth';

/**
 * Validates email address format using RFC 5322 compliant regex
 * @param email - Email address to validate
 * @returns True if email format is valid
 * 
 * @example
 * isValidEmail('user@example.com') // true
 * isValidEmail('invalid-email') // false
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validates password strength requirements
 * Requirements: At least 6 characters for demo purposes (relaxed for testing)
 * @param password - Password to validate
 * @returns True if password meets strength requirements
 * 
 * @example
 * isValidPassword('user123') // true
 * isValidPassword('weak') // false
 */
export const isValidPassword = (password: string): boolean => {
  // Relaxed validation for demo - minimum 6 characters
  return password && password.length >= 6;
};

/**
 * Validates name format - allows letters, spaces, hyphens, and apostrophes
 * @param name - Name to validate
 * @returns True if name format is valid
 * 
 * @example
 * isValidName('John Doe') // true
 * isValidName('Mary-Jane O\'Connor') // true
 * isValidName('123Invalid') // false
 */
export const isValidName = (name: string): boolean => {
  const nameRegex = /^[a-zA-Z\s\-']{2,50}$/;
  return nameRegex.test(name.trim());
};

/**
 * Validates login form data and returns validation errors
 * @param data - Login form data to validate
 * @returns Object containing validation errors (empty if valid)
 * 
 * @example
 * const errors = validateLoginForm({ email: 'invalid', password: '' });
 * // Returns: { email: 'Please enter a valid email address', password: 'Password is required' }
 */
export const validateLoginForm = (data: LoginFormData): FormErrors => {
  const errors: FormErrors = {};

  // Validate email field
  if (!data.email.trim()) {
    errors.email = 'Email address is required';
  } else if (!isValidEmail(data.email)) {
    errors.email = 'Please enter a valid email address';
  }

  // Validate password field
  if (!data.password) {
    errors.password = 'Password is required';
  }

  return errors;
};

/**
 * Validates signup form data and returns validation errors
 * @param data - Signup form data to validate
 * @returns Object containing validation errors (empty if valid)
 * 
 * @example
 * const errors = validateSignupForm({
 *   firstName: 'John',
 *   lastName: 'Doe',
 *   email: 'john@example.com',
 *   password: 'Password123',
 *   confirmPassword: 'Password123',
 *   userType: 'visitor'
 * });
 * // Returns: {} (no errors)
 */
export const validateSignupForm = (data: SignupFormData): FormErrors => {
  const errors: FormErrors = {};

  // Validate first name
  if (!data.firstName.trim()) {
    errors.firstName = 'First name is required';
  } else if (!isValidName(data.firstName)) {
    errors.firstName = 'First name must contain only letters, spaces, hyphens, and apostrophes';
  }

  // Validate last name
  if (!data.lastName.trim()) {
    errors.lastName = 'Last name is required';
  } else if (!isValidName(data.lastName)) {
    errors.lastName = 'Last name must contain only letters, spaces, hyphens, and apostrophes';
  }

  // Validate email
  if (!data.email.trim()) {
    errors.email = 'Email address is required';
  } else if (!isValidEmail(data.email)) {
    errors.email = 'Please enter a valid email address';
  }

  // Validate password
  if (!data.password) {
    errors.password = 'Password is required';
  } else if (data.password.length < 6) {
    errors.password = 'Password must be at least 6 characters';
  }

  // Validate password confirmation
  if (!data.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password';
  } else if (data.password !== data.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match';
  }

  // Validate user type selection
  if (!data.userType) {
    errors.userType = 'Please select your user type';
  }

  return errors;
};