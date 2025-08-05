/**
 * @fileoverview Date and time utility functions
 * @description Provides common date formatting and manipulation functions
 * used throughout the appointment booking system.
 */

/**
 * Formats a date string into a human-readable format
 * @param dateString - Date string in YYYY-MM-DD format
 * @param options - Intl.DateTimeFormat options
 * @returns Formatted date string
 * 
 * @example
 * formatDate('2024-01-15') // "January 15, 2024"
 * formatDate('2024-01-15', { weekday: 'long' }) // "Monday, January 15, 2024"
 */
export const formatDate = (
  dateString: string, 
  options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }
): string => {
  return new Date(dateString).toLocaleDateString('en-US', options);
};

/**
 * Gets the minimum date for appointment booking (tomorrow)
 * @returns Date string in YYYY-MM-DD format
 */
export const getMinBookingDate = (): string => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split('T')[0];
};

/**
 * Calculates the number of days between two dates
 * @param startDate - Start date string
 * @param endDate - End date string
 * @returns Number of days between the dates
 */
export const daysBetween = (startDate: string, endDate: string): number => {
  if (!startDate || !endDate) return 0;
  
  const start = new Date(startDate);
  const end = new Date(endDate);
  
  if (isNaN(start.getTime()) || isNaN(end.getTime())) return 0;
  
  const diffTime = Math.abs(end.getTime() - start.getTime());
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

/**
 * Checks if a date is in the past
 * @param dateString - Date string to check
 * @returns True if the date is in the past
 */
export const isDateInPast = (dateString: string): boolean => {
  if (!dateString) return false;
  
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return false;
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date < today;
};

/**
 * Gets the current time in HH:MM AM/PM format
 * @returns Current time string
 */
export const getCurrentTime = (): string => {
  return new Date().toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });
};