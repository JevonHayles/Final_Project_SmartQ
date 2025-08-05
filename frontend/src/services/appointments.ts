/**
 * @fileoverview Appointments API service
 * @description Handles appointment booking, management, and scheduling operations
 */

import { apiClient, ApiResponse } from './api';
import { Appointment } from '../types/appointment';

/** Appointment booking request data */
export interface BookAppointmentData {
  /** ID of the selected parish */
  parishId: string;
  /** ID of the selected branch */
  branchId: string;
  /** ID of the requested service */
  serviceId: string;
  /** Appointment date in YYYY-MM-DD format */
  date: string;
  /** Appointment time (e.g., "10:00 AM") */
  time: string;
  /** Optional notes for the appointment */
  notes?: string;
}

/** Appointment reschedule request data */
export interface RescheduleAppointmentData {
  /** New appointment date in YYYY-MM-DD format */
  date: string;
  /** New appointment time (e.g., "10:00 AM") */
  time: string;
  /** Optional reason for rescheduling */
  reason?: string;
}

/** Available time slot data */
export interface TimeSlot {
  /** Unique time slot identifier */
  id: string;
  /** Time display string (e.g., "10:00 AM") */
  time: string;
  /** Whether this slot is available for booking */
  isAvailable: boolean;
  /** ID of the agent assigned to this slot */
  agentId?: string;
}

/** Queue status information */
export interface QueueStatus {
  /** Current position in queue */
  position: number;
  /** Total number of people in queue */
  totalInQueue: number;
  /** Estimated wait time in minutes */
  estimatedWaitTime: number;
  /** Whether the queue is currently active */
  isActive: boolean;
  /** Last update timestamp */
  lastUpdated: string;
}

/**
 * Appointments service class
 */
export class AppointmentsService {
  /**
   * Books a new appointment
   * @param appointmentData - Appointment booking data
   * @returns Promise resolving to created appointment
   * 
   * @example
   * const response = await appointmentsService.bookAppointment({
   *   parishId: '1',
   *   branchId: '2',
   *   serviceId: '3',
   *   date: '2024-01-15',
   *   time: '10:00 AM',
   *   notes: 'First time visitor'
   * });
   */
  async bookAppointment(appointmentData: BookAppointmentData): Promise<ApiResponse<Appointment>> {
    try {
      console.log('📅 Booking appointment with data:', appointmentData);
      const response = await apiClient.post<Appointment>('/appointments', appointmentData);
      
      if (response.success) {
        console.log('✅ Appointment booked successfully:', response.data);
      } else {
        console.error('❌ Failed to book appointment:', response.error);
      }
      
      return response;
    } catch (error) {
      console.error('🚨 Book appointment API call failed:', error);
      throw error;
    }
  }

  /**
   * Gets all appointments for the current user
   * @param filters - Optional filters for appointments
   * @returns Promise resolving to appointments list
   * 
   * @example
   * const response = await appointmentsService.getAppointments({
   *   status: 'scheduled',
   *   fromDate: '2024-01-01'
   * });
   */
  async getAppointments(filters?: {
    status?: 'scheduled' | 'completed' | 'cancelled' | 'rescheduled';
    fromDate?: string;
    toDate?: string;
  }): Promise<ApiResponse<Appointment[]>> {
    try {
      console.log('📋 Fetching appointments with filters:', filters);
      const response = await apiClient.get<Appointment[]>('/appointments', filters);
      
      if (response.success) {
        console.log('✅ Appointments fetched successfully:', response.data?.length, 'appointments');
      } else {
        console.error('❌ Failed to fetch appointments:', response.error);
      }
      
      return response;
    } catch (error) {
      console.error('🚨 Get appointments API call failed:', error);
      throw error;
    }
  }

  /**
   * Gets a specific appointment by ID
   * @param appointmentId - Appointment ID
   * @returns Promise resolving to appointment details
   */
  async getAppointment(appointmentId: string): Promise<ApiResponse<Appointment>> {
    return apiClient.get<Appointment>(`/appointments/${appointmentId}`);
  }

  /**
   * Reschedules an existing appointment
   * @param appointmentId - Appointment ID to reschedule
   * @param rescheduleData - New appointment details
   * @returns Promise resolving to updated appointment
   * 
   * @example
   * const response = await appointmentsService.rescheduleAppointment('123', {
   *   date: '2024-01-20',
   *   time: '2:00 PM',
   *   reason: 'Schedule conflict'
   * });
   */
  async rescheduleAppointment(
    appointmentId: string,
    rescheduleData: RescheduleAppointmentData
  ): Promise<ApiResponse<Appointment>> {
    return apiClient.put<Appointment>(`/appointments/${appointmentId}/reschedule`, rescheduleData);
  }

  /**
   * Cancels an appointment
   * @param appointmentId - Appointment ID to cancel
   * @param reason - Optional cancellation reason
   * @returns Promise resolving to cancellation confirmation
   * 
   * @example
   * const response = await appointmentsService.cancelAppointment('123', 'No longer needed');
   */
  async cancelAppointment(
    appointmentId: string,
    reason?: string
  ): Promise<ApiResponse<void>> {
    return apiClient.delete(`/appointments/${appointmentId}?reason=${encodeURIComponent(reason || '')}`);
  }

  /**
   * Gets available time slots for a specific date and branch
   * @param date - Date in YYYY-MM-DD format
   * @param branchId - Branch ID
   * @param serviceId - Service ID (optional, for duration-based filtering)
   * @returns Promise resolving to available time slots
   * 
   * @example
   * const response = await appointmentsService.getAvailableTimeSlots(
   *   '2024-01-15',
   *   'branch-123',
   *   'service-456'
   * );
   */
  async getAvailableTimeSlots(
    date: string,
    branchId: string,
    serviceId?: string
  ): Promise<ApiResponse<TimeSlot[]>> {
    const params: Record<string, string> = { date, branch_id: branchId };
    if (serviceId) {
      params.service_id = serviceId;
    }
    
    return apiClient.get<TimeSlot[]>('/time-slots', params);
  }

  /**
   * Gets queue status for a specific appointment
   * @param appointmentId - Appointment ID
   * @returns Promise resolving to queue status
   * 
   * @example
   * const response = await appointmentsService.getQueueStatus('appointment-123');
   */
  async getQueueStatus(appointmentId: string): Promise<ApiResponse<QueueStatus>> {
    return apiClient.get<QueueStatus>(`/appointments/${appointmentId}/queue-status`);
  }

  /**
   * Gets upcoming appointments for dashboard display
   * @param limit - Maximum number of appointments to return
   * @returns Promise resolving to upcoming appointments
   */
  async getUpcomingAppointments(limit: number = 5): Promise<ApiResponse<Appointment[]>> {
    return apiClient.get<Appointment[]>('/appointments/upcoming', { limit: limit.toString() });
  }

  /**
   * Sends appointment reminder
   * @param appointmentId - Appointment ID
   * @param method - Reminder method ('email' | 'sms' | 'both')
   * @returns Promise resolving to reminder confirmation
   */
  async sendReminder(
    appointmentId: string,
    method: 'email' | 'sms' | 'both' = 'email'
  ): Promise<ApiResponse<void>> {
    return apiClient.post<void>(`/appointments/${appointmentId}/reminder`, { method });
  }
}

/** Default appointments service instance */
export const appointmentsService = new AppointmentsService();