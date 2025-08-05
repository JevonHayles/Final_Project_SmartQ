/**
 * @fileoverview Application constants and configuration
 * @description Defines constant values used throughout the application
 * including time slots, service categories, and system limits.
 */

/** Demo credentials for testing */
export const DEMO_CREDENTIALS = {
  USER: {
    email: 'user@smartq.gov',
    password: 'user123',
    type: 'visitor' as const
  },
  STAFF: {
    email: 'staff@smartq.gov', 
    password: 'staff123',
    type: 'staff' as const
  }
}