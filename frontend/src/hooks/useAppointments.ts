/**
 * @fileoverview Appointments management hook
 * @description Custom hook for managing appointments data and operations
 */

import { useState, useEffect, useCallback } from 'react';
import { appointmentsService, BookAppointmentData, RescheduleAppointmentData } from '../services/appointments';
import { Appointment } from '../types/appointment';

/** Appointments hook state */
interface UseAppointmentsState {
  /** List of user's appointments */
  appointments: Appointment[];
  /** Whether appointments are being loaded */
  isLoading: boolean;
  /** Current error message */
  error: string | null;
  /** Whether a mutation is in progress */
  isMutating: boolean;
}

/** Appointments hook return type */
interface UseAppointmentsReturn extends UseAppointmentsState {
  /** Book new appointment function */
  bookAppointment: (data: BookAppointmentData) => Promise<Appointment | null>;
  /** Reschedule appointment function */
  rescheduleAppointment: (id: string, data: RescheduleAppointmentData) => Promise<Appointment | null>;
  /** Cancel appointment function */
  cancelAppointment: (id: string, reason?: string) => Promise<boolean>;
  /** Refresh appointments function */
  refreshAppointments: () => Promise<void>;
  /** Clear error function */
  clearError: () => void;
  /** Get upcoming appointments */
  upcomingAppointments: Appointment[];
  /** Get past appointments */
  pastAppointments: Appointment[];
}

/**
 * Custom hook for appointments management
 * 
 * @returns Appointments state and functions
 * 
 * @example
 * const { 
 *   appointments, 
 *   isLoading, 
 *   bookAppointment, 
 *   rescheduleAppointment 
 * } = useAppointments();
 * 
 * const handleBooking = async (appointmentData) => {
 *   const newAppointment = await bookAppointment(appointmentData);
 *   if (newAppointment) {
 *     // Appointment booked successfully
 *   }
 * };
 */
export const useAppointments = (): UseAppointmentsReturn => {
  const [state, setState] = useState<UseAppointmentsState>({
    appointments: [],
    isLoading: false,
    error: null,
    isMutating: false,
  });

  /**
   * Loads appointments on mount
   */
  useEffect(() => {
    loadAppointments();
  }, []);

  /**
   * Loads appointments from the API
   */
  const loadAppointments = useCallback(async (): Promise<void> => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      console.log('🔄 Loading appointments from backend...');
      const response = await appointmentsService.getAppointments();
      
      if (response.success && response.data) {
        console.log('✅ Successfully loaded', response.data.length, 'appointments from backend');
        setState(prev => ({
          ...prev,
          appointments: response.data!,
          isLoading: false,
          error: null,
        }));
      } else {
        console.error('❌ Backend returned error for appointments:', response.error?.message);
        setState(prev => ({
          ...prev,
          appointments: [], // Set empty array instead of keeping old data
          isLoading: false,
          error: response.error?.message || 'Failed to load appointments',
        }));
      }
    } catch (error: any) {
      console.error('🚨 Network/API error loading appointments:', error.message);
      setState(prev => ({
        ...prev,
        appointments: [], // Set empty array on error
        isLoading: false,
        error: error.message || 'Failed to load appointments',
      }));
    }
  }, []);

  /**
   * Books a new appointment
   */
  const bookAppointment = useCallback(async (data: BookAppointmentData): Promise<Appointment | null> => {
    setState(prev => ({ ...prev, isMutating: true, error: null }));

    try {
      console.log('📝 Attempting to book appointment:', data);
      const response = await appointmentsService.bookAppointment(data);
      
      if (response.success && response.data) {
        console.log('✅ Appointment booked successfully, adding to local state');
        setState(prev => ({
          ...prev,
          appointments: [...prev.appointments, response.data!],
          isMutating: false,
          error: null,
        }));
        return response.data;
      } else {
        console.error('❌ Failed to book appointment:', response.error?.message);
        setState(prev => ({
          ...prev,
          isMutating: false,
          error: response.error?.message || 'Failed to book appointment',
        }));
        return null;
      }
    } catch (error: any) {
      console.error('🚨 Error booking appointment:', error.message);
      setState(prev => ({
        ...prev,
        isMutating: false,
        error: error.message || 'Failed to book appointment',
      }));
      return null;
    }
  }, []);

  /**
   * Reschedules an existing appointment
   */
  const rescheduleAppointment = useCallback(async (
    id: string, 
    data: RescheduleAppointmentData
  ): Promise<Appointment | null> => {
    setState(prev => ({ ...prev, isMutating: true, error: null }));

    try {
      const response = await appointmentsService.rescheduleAppointment(id, data);
      
      if (response.success && response.data) {
        setState(prev => ({
          ...prev,
          appointments: prev.appointments.map(apt => 
            apt.id === id ? response.data! : apt
          ),
          isMutating: false,
          error: null,
        }));
        return response.data;
      } else {
        setState(prev => ({
          ...prev,
          isMutating: false,
          error: response.error?.message || 'Failed to reschedule appointment',
        }));
        return null;
      }
    } catch (error: any) {
      setState(prev => ({
        ...prev,
        isMutating: false,
        error: error.message || 'Failed to reschedule appointment',
      }));
      return null;
    }
  }, []);

  /**
   * Cancels an appointment
   */
  const cancelAppointment = useCallback(async (id: string, reason?: string): Promise<boolean> => {
    setState(prev => ({ ...prev, isMutating: true, error: null }));

    try {
      const response = await appointmentsService.cancelAppointment(id, reason);
      
      if (response.success) {
        setState(prev => ({
          ...prev,
          appointments: prev.appointments.map(apt => 
            apt.id === id ? { ...apt, status: 'cancelled' as const } : apt
          ),
          isMutating: false,
          error: null,
        }));
        return true;
      } else {
        setState(prev => ({
          ...prev,
          isMutating: false,
          error: response.error?.message || 'Failed to cancel appointment',
        }));
        return false;
      }
    } catch (error: any) {
      setState(prev => ({
        ...prev,
        isMutating: false,
        error: error.message || 'Failed to cancel appointment',
      }));
      return false;
    }
  }, []);

  /**
   * Refreshes appointments data
   */
  const refreshAppointments = useCallback(async (): Promise<void> => {
    await loadAppointments();
  }, [loadAppointments]);

  /**
   * Clears the current error
   */
  const clearError = useCallback((): void => {
    setState(prev => ({ ...prev, error: null }));
  }, []);

  /**
   * Gets upcoming appointments (scheduled status)
   */
  const upcomingAppointments = state.appointments.filter(
    apt => apt.status === 'scheduled'
  );

  /**
   * Gets past appointments (completed or cancelled)
   */
  const pastAppointments = state.appointments.filter(
    apt => apt.status === 'completed' || apt.status === 'cancelled'
  );

  return {
    ...state,
    bookAppointment,
    rescheduleAppointment,
    cancelAppointment,
    refreshAppointments,
    clearError,
    upcomingAppointments,
    pastAppointments,
  };
};