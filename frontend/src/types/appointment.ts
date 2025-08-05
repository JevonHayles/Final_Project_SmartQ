/**
 * @fileoverview Government office appointment system TypeScript interfaces and types
 * @description Defines all data structures for appointments, users, queues, and analytics
 * used throughout the government facilities management system.
 */

/** User profile information */
export interface User {
  /** Unique user identifier */
  id: string;
  /** User's first name */
  firstName: string;
  /** User's last name */
  lastName: string;
  /** User's email address */
  email: string;
  /** User's phone number (optional) */
  phone?: string;
  /** User's date of birth (optional) */
  dateOfBirth?: string;
}

/** Service agent/staff member information */
export interface ServiceAgent {
  /** Unique agent identifier */
  id: string;
  /** Agent's full name */
  name: string;
  /** Agent's area of specialization */
  specialization: string;
  /** Department the agent belongs to */
  department: string;
  /** Agent's profile picture URL (optional) */
  avatar?: string;
  /** Whether the agent is currently available */
  isAvailable: boolean;
}

/** Government department information */
export interface Department {
  /** Unique department identifier */
  id: string;
  /** Department name */
  name: string;
  /** Department description */
  description: string;
  /** Icon identifier for UI display */
  icon: string;
}

/** Available time slot for appointments */
export interface TimeSlot {
  /** Unique time slot identifier */
  id: string;
  /** Time display string (e.g., "10:00 AM") */
  time: string;
  /** Whether this time slot is available for booking */
  isAvailable: boolean;
  /** ID of the agent assigned to this time slot */
  agentId: string;
}

/** Complete appointment record */
export interface Appointment {
  /** Unique appointment identifier */
  id: string;
  /** ID of the user who booked the appointment */
  userId: string;
  /** ID of the assigned service agent */
  agentId: string;
  /** ID of the relevant department */
  departmentId: string;
  /** ID of the parish/region */
  parishId: string;
  /** ID of the specific branch/office */
  branchId: string;
  /** Appointment date (YYYY-MM-DD format) */
  date: string;
  /** Appointment time (e.g., "10:00 AM") */
  time: string;
  /** Current status of the appointment */
  status: 'scheduled' | 'completed' | 'cancelled' | 'rescheduled';
  /** Type/category of service requested */
  type: string;
  /** Additional notes about the appointment (optional) */
  notes?: string;
  /** Current position in queue (optional) */
  queuePosition?: number;
  /** Estimated wait time in minutes (optional) */
  estimatedWaitTime?: number;
}

/** Real-time queue status information */
export interface QueueStatus {
  /** User's current position in the queue */
  currentPosition: number;
  /** Total number of people in the queue */
  totalInQueue: number;
  /** Estimated wait time in minutes */
  estimatedWaitTime: number;
  /** Time of next scheduled appointment */
  nextAppointmentTime: string;
  /** Whether the queue is currently active */
  isActive: boolean;
}

/** Dashboard statistics summary */
export interface DashboardStats {
  /** Number of upcoming appointments */
  upcomingAppointments: number;
  /** Number of completed appointments */
  completedAppointments: number;
  /** Current position in queue (optional) */
  currentQueuePosition?: number;
  /** Date of next appointment (optional) */
  nextAppointmentDate?: string;
}

/** Filter options for appointment lists */
export type AppointmentFilter = 'all' | 'upcoming' | 'past' | 'cancelled';