/**
 * @fileoverview Queue management API service
 * @description Handles queue operations for staff members including customer management
 */

import { apiClient, ApiResponse } from './api';

/** Queue item data structure */
export interface QueueItem {
  /** Unique queue item identifier */
  id: string;
  /** Ticket number for customer reference */
  ticketNumber: string;
  /** Customer's full name */
  customerName: string;
  /** Customer's phone number */
  customerPhone: string;
  /** Customer's email address (optional) */
  customerEmail?: string;
  /** Type of service requested */
  serviceName: string;
  /** Scheduled appointment time (optional) */
  appointmentTime?: string;
  /** Current wait time in minutes */
  waitTimeMinutes: number;
  /** Current status in the queue */
  status: 'waiting' | 'serving' | 'delayed' | 'no_show' | 'completed';
  /** Whether customer is a walk-in */
  isWalkIn: boolean;
  /** Priority level for service */
  priority: 'normal' | 'urgent';
  /** Position in queue */
  position: number;
  /** ID of staff member serving (if applicable) */
  servedByStaffId?: string;
  /** Creation timestamp */
  createdAt: string;
  /** Last update timestamp */
  updatedAt: string;
}

/** Walk-in customer data for adding to queue */
export interface AddWalkInData {
  /** Customer's full name */
  name: string;
  /** Customer's phone number */
  phone: string;
  /** Customer's email address (optional) */
  email?: string;
  /** Service requested */
  service: string;
  /** Priority level */
  priority?: 'normal' | 'urgent';
}

/** Queue statistics data */
export interface QueueStats {
  /** Total customers in queue */
  totalInQueue: number;
  /** Number currently being served */
  currentlyServing: number;
  /** Number of walk-ins today */
  walkInsToday: number;
  /** Average wait time in minutes */
  averageWaitTime: number;
  /** Queue status */
  queueStatus: 'active' | 'paused' | 'closed';
}

/** Queue status update data */
export interface UpdateQueueStatusData {
  /** New status for the queue item */
  status: 'waiting' | 'serving' | 'delayed' | 'no_show' | 'completed';
  /** Optional notes about the status change */
  notes?: string;
  /** Staff member ID making the change */
  staffId?: string;
}

/**
 * Queue management service class (Staff only)
 */
export class QueueService {
  /**
   * Gets the current queue with all customers
   * @param filters - Optional filters for queue items
   * @returns Promise resolving to queue items
   * 
   * @example
   * const response = await queueService.getCurrentQueue({
   *   status: 'waiting',
   *   priority: 'urgent'
   * });
   */
  async getCurrentQueue(filters?: {
    status?: 'waiting' | 'serving' | 'delayed' | 'no_show';
    priority?: 'normal' | 'urgent';
    isWalkIn?: boolean;
  }): Promise<ApiResponse<QueueItem[]>> {
    return apiClient.get<QueueItem[]>('/queue', filters);
  }

  /**
   * Gets queue statistics for dashboard
   * @returns Promise resolving to queue statistics
   */
  async getQueueStats(): Promise<ApiResponse<QueueStats>> {
    return apiClient.get<QueueStats>('/queue/stats');
  }

  /**
   * Adds a walk-in customer to the queue
   * @param walkInData - Walk-in customer information
   * @returns Promise resolving to created queue item
   * 
   * @example
   * const response = await queueService.addWalkIn({
   *   name: 'John Doe',
   *   phone: '+1234567890',
   *   email: 'john@example.com',
   *   service: 'General Inquiry',
   *   priority: 'normal'
   * });
   */
  async addWalkIn(walkInData: AddWalkInData): Promise<ApiResponse<QueueItem>> {
    return apiClient.post<QueueItem>('/queue/walk-in', walkInData);
  }

  /**
   * Updates the status of a queue item
   * @param queueItemId - Queue item ID
   * @param statusData - New status information
   * @returns Promise resolving to updated queue item
   * 
   * @example
   * const response = await queueService.updateQueueItemStatus('item-123', {
   *   status: 'serving',
   *   staffId: 'staff-456',
   *   notes: 'Started serving customer'
   * });
   */
  async updateQueueItemStatus(
    queueItemId: string,
    statusData: UpdateQueueStatusData
  ): Promise<ApiResponse<QueueItem>> {
    return apiClient.put<QueueItem>(`/queue/${queueItemId}/status`, statusData);
  }

  /**
   * Marks a customer as being served
   * @param queueItemId - Queue item ID
   * @param staffId - ID of staff member serving the customer
   * @returns Promise resolving to updated queue item
   */
  async serveCustomer(queueItemId: string, staffId: string): Promise<ApiResponse<QueueItem>> {
    return this.updateQueueItemStatus(queueItemId, {
      status: 'serving',
      staffId,
      notes: 'Customer is now being served'
    });
  }

  /**
   * Marks a customer as completed/resolved
   * @param queueItemId - Queue item ID
   * @param staffId - ID of staff member who served the customer
   * @param notes - Optional completion notes
   * @returns Promise resolving to completion confirmation
   */
  async completeService(
    queueItemId: string,
    staffId: string,
    notes?: string
  ): Promise<ApiResponse<void>> {
    return apiClient.post<void>(`/queue/${queueItemId}/complete`, {
      staffId,
      notes: notes || 'Service completed successfully'
    });
  }

  /**
   * Delays a customer's service
   * @param queueItemId - Queue item ID
   * @param reason - Reason for delay
   * @param estimatedDelay - Estimated delay in minutes
   * @returns Promise resolving to updated queue item
   */
  async delayCustomer(
    queueItemId: string,
    reason: string,
    estimatedDelay?: number
  ): Promise<ApiResponse<QueueItem>> {
    return this.updateQueueItemStatus(queueItemId, {
      status: 'delayed',
      notes: `Delayed: ${reason}${estimatedDelay ? ` (Est. ${estimatedDelay} min)` : ''}`
    });
  }

  /**
   * Marks a customer as no-show
   * @param queueItemId - Queue item ID
   * @param staffId - ID of staff member marking no-show
   * @returns Promise resolving to updated queue item
   */
  async markNoShow(queueItemId: string, staffId: string): Promise<ApiResponse<QueueItem>> {
    return this.updateQueueItemStatus(queueItemId, {
      status: 'no_show',
      staffId,
      notes: 'Customer did not show up for appointment'
    });
  }

  /**
   * Removes a customer from the queue
   * @param queueItemId - Queue item ID
   * @param reason - Reason for removal
   * @returns Promise resolving to removal confirmation
   */
  async removeFromQueue(queueItemId: string, reason: string): Promise<ApiResponse<void>> {
    return apiClient.delete(`/queue/${queueItemId}?reason=${encodeURIComponent(reason)}`);
  }

  /**
   * Gets the next customer in queue
   * @returns Promise resolving to next queue item
   */
  async getNextCustomer(): Promise<ApiResponse<QueueItem | null>> {
    return apiClient.get<QueueItem | null>('/queue/next');
  }

  /**
   * Calls the next customer to be served
   * @param staffId - ID of staff member calling the customer
   * @returns Promise resolving to called customer
   */
  async callNextCustomer(staffId: string): Promise<ApiResponse<QueueItem>> {
    return apiClient.post<QueueItem>('/queue/call-next', { staffId });
  }

  /**
   * Updates queue settings (active/paused/closed)
   * @param status - New queue status
   * @param staffId - ID of staff member making the change
   * @returns Promise resolving to status update confirmation
   */
  async updateQueueStatus(
    status: 'active' | 'paused' | 'closed',
    staffId: string
  ): Promise<ApiResponse<void>> {
    return apiClient.put<void>('/queue/status', { status, staffId });
  }

  /**
   * Gets queue history for a specific date
   * @param date - Date in YYYY-MM-DD format
   * @returns Promise resolving to historical queue data
   */
  async getQueueHistory(date: string): Promise<ApiResponse<QueueItem[]>> {
    return apiClient.get<QueueItem[]>('/queue/history', { date });
  }
}

/** Default queue service instance */
export const queueService = new QueueService();