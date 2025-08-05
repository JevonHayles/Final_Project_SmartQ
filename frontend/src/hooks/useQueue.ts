/**
 * @fileoverview Queue management hook
 * @description Custom hook for managing queue operations (Staff only)
 */

import { useState, useEffect, useCallback } from 'react';
import { queueService, QueueItem, AddWalkInData, QueueStats } from '../services/queue';

/** Queue hook state */
interface UseQueueState {
  /** Current queue items */
  queueItems: QueueItem[];
  /** Queue statistics */
  stats: QueueStats | null;
  /** Whether queue data is being loaded */
  isLoading: boolean;
  /** Current error message */
  error: string | null;
  /** Whether a mutation is in progress */
  isMutating: boolean;
}

/** Queue hook return type */
interface UseQueueReturn extends UseQueueState {
  /** Add walk-in customer function */
  addWalkIn: (data: AddWalkInData) => Promise<QueueItem | null>;
  /** Serve customer function */
  serveCustomer: (id: string, staffId: string) => Promise<boolean>;
  /** Complete service function */
  completeService: (id: string, staffId: string, notes?: string) => Promise<boolean>;
  /** Delay customer function */
  delayCustomer: (id: string, reason: string, estimatedDelay?: number) => Promise<boolean>;
  /** Mark no-show function */
  markNoShow: (id: string, staffId: string) => Promise<boolean>;
  /** Remove from queue function */
  removeFromQueue: (id: string, reason: string) => Promise<boolean>;
  /** Call next customer function */
  callNextCustomer: (staffId: string) => Promise<QueueItem | null>;
  /** Refresh queue function */
  refreshQueue: () => Promise<void>;
  /** Clear error function */
  clearError: () => void;
}

/**
 * Custom hook for queue management (Staff only)
 * 
 * @returns Queue state and functions
 * 
 * @example
 * const { 
 *   queueItems, 
 *   stats, 
 *   addWalkIn, 
 *   serveCustomer 
 * } = useQueue();
 * 
 * const handleAddWalkIn = async (walkInData) => {
 *   const newQueueItem = await addWalkIn(walkInData);
 *   if (newQueueItem) {
 *     // Walk-in added successfully
 *   }
 * };
 */
export const useQueue = (): UseQueueReturn => {
  const [state, setState] = useState<UseQueueState>({
    queueItems: [],
    stats: null,
    isLoading: false,
    error: null,
    isMutating: false,
  });

  /**
   * Loads queue data on mount and sets up polling
   */
  useEffect(() => {
    loadQueueData();
    
    // Set up polling for real-time updates
    const interval = setInterval(loadQueueData, 30000); // Poll every 30 seconds
    
    return () => clearInterval(interval);
  }, []);

  /**
   * Loads queue data from the API
   */
  const loadQueueData = useCallback(async (): Promise<void> => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const [queueResponse, statsResponse] = await Promise.all([
        queueService.getCurrentQueue(),
        queueService.getQueueStats()
      ]);
      
      if (queueResponse.success && statsResponse.success) {
        setState(prev => ({
          ...prev,
          queueItems: queueResponse.data || [],
          stats: statsResponse.data || null,
          isLoading: false,
          error: null,
        }));
      } else {
        setState(prev => ({
          ...prev,
          isLoading: false,
          error: queueResponse.error?.message || statsResponse.error?.message || 'Failed to load queue data',
        }));
      }
    } catch (error: any) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error.message || 'Failed to load queue data',
      }));
    }
  }, []);

  /**
   * Adds a walk-in customer to the queue
   */
  const addWalkIn = useCallback(async (data: AddWalkInData): Promise<QueueItem | null> => {
    setState(prev => ({ ...prev, isMutating: true, error: null }));

    try {
      const response = await queueService.addWalkIn(data);
      
      if (response.success && response.data) {
        setState(prev => ({
          ...prev,
          queueItems: [...prev.queueItems, response.data!],
          isMutating: false,
          error: null,
        }));
        
        // Refresh stats
        loadQueueData();
        return response.data;
      } else {
        setState(prev => ({
          ...prev,
          isMutating: false,
          error: response.error?.message || 'Failed to add walk-in customer',
        }));
        return null;
      }
    } catch (error: any) {
      setState(prev => ({
        ...prev,
        isMutating: false,
        error: error.message || 'Failed to add walk-in customer',
      }));
      return null;
    }
  }, [loadQueueData]);

  /**
   * Marks a customer as being served
   */
  const serveCustomer = useCallback(async (id: string, staffId: string): Promise<boolean> => {
    setState(prev => ({ ...prev, isMutating: true, error: null }));

    try {
      const response = await queueService.serveCustomer(id, staffId);
      
      if (response.success && response.data) {
        setState(prev => ({
          ...prev,
          queueItems: prev.queueItems.map(item => 
            item.id === id ? response.data! : item
          ),
          isMutating: false,
          error: null,
        }));
        return true;
      } else {
        setState(prev => ({
          ...prev,
          isMutating: false,
          error: response.error?.message || 'Failed to serve customer',
        }));
        return false;
      }
    } catch (error: any) {
      setState(prev => ({
        ...prev,
        isMutating: false,
        error: error.message || 'Failed to serve customer',
      }));
      return false;
    }
  }, []);

  /**
   * Marks a customer's service as completed
   */
  const completeService = useCallback(async (
    id: string, 
    staffId: string, 
    notes?: string
  ): Promise<boolean> => {
    setState(prev => ({ ...prev, isMutating: true, error: null }));

    try {
      const response = await queueService.completeService(id, staffId, notes);
      
      if (response.success) {
        setState(prev => ({
          ...prev,
          queueItems: prev.queueItems.filter(item => item.id !== id),
          isMutating: false,
          error: null,
        }));
        
        // Refresh stats
        loadQueueData();
        return true;
      } else {
        setState(prev => ({
          ...prev,
          isMutating: false,
          error: response.error?.message || 'Failed to complete service',
        }));
        return false;
      }
    } catch (error: any) {
      setState(prev => ({
        ...prev,
        isMutating: false,
        error: error.message || 'Failed to complete service',
      }));
      return false;
    }
  }, [loadQueueData]);

  /**
   * Delays a customer's service
   */
  const delayCustomer = useCallback(async (
    id: string, 
    reason: string, 
    estimatedDelay?: number
  ): Promise<boolean> => {
    setState(prev => ({ ...prev, isMutating: true, error: null }));

    try {
      const response = await queueService.delayCustomer(id, reason, estimatedDelay);
      
      if (response.success && response.data) {
        setState(prev => ({
          ...prev,
          queueItems: prev.queueItems.map(item => 
            item.id === id ? response.data! : item
          ),
          isMutating: false,
          error: null,
        }));
        return true;
      } else {
        setState(prev => ({
          ...prev,
          isMutating: false,
          error: response.error?.message || 'Failed to delay customer',
        }));
        return false;
      }
    } catch (error: any) {
      setState(prev => ({
        ...prev,
        isMutating: false,
        error: error.message || 'Failed to delay customer',
      }));
      return false;
    }
  }, []);

  /**
   * Marks a customer as no-show
   */
  const markNoShow = useCallback(async (id: string, staffId: string): Promise<boolean> => {
    setState(prev => ({ ...prev, isMutating: true, error: null }));

    try {
      const response = await queueService.markNoShow(id, staffId);
      
      if (response.success && response.data) {
        setState(prev => ({
          ...prev,
          queueItems: prev.queueItems.map(item => 
            item.id === id ? response.data! : item
          ),
          isMutating: false,
          error: null,
        }));
        return true;
      } else {
        setState(prev => ({
          ...prev,
          isMutating: false,
          error: response.error?.message || 'Failed to mark as no-show',
        }));
        return false;
      }
    } catch (error: any) {
      setState(prev => ({
        ...prev,
        isMutating: false,
        error: error.message || 'Failed to mark as no-show',
      }));
      return false;
    }
  }, []);

  /**
   * Removes a customer from the queue
   */
  const removeFromQueue = useCallback(async (id: string, reason: string): Promise<boolean> => {
    setState(prev => ({ ...prev, isMutating: true, error: null }));

    try {
      const response = await queueService.removeFromQueue(id, reason);
      
      if (response.success) {
        setState(prev => ({
          ...prev,
          queueItems: prev.queueItems.filter(item => item.id !== id),
          isMutating: false,
          error: null,
        }));
        
        // Refresh stats
        loadQueueData();
        return true;
      } else {
        setState(prev => ({
          ...prev,
          isMutating: false,
          error: response.error?.message || 'Failed to remove from queue',
        }));
        return false;
      }
    } catch (error: any) {
      setState(prev => ({
        ...prev,
        isMutating: false,
        error: error.message || 'Failed to remove from queue',
      }));
      return false;
    }
  }, [loadQueueData]);

  /**
   * Calls the next customer to be served
   */
  const callNextCustomer = useCallback(async (staffId: string): Promise<QueueItem | null> => {
    setState(prev => ({ ...prev, isMutating: true, error: null }));

    try {
      const response = await queueService.callNextCustomer(staffId);
      
      if (response.success && response.data) {
        setState(prev => ({
          ...prev,
          queueItems: prev.queueItems.map(item => 
            item.id === response.data!.id ? response.data! : item
          ),
          isMutating: false,
          error: null,
        }));
        return response.data;
      } else {
        setState(prev => ({
          ...prev,
          isMutating: false,
          error: response.error?.message || 'Failed to call next customer',
        }));
        return null;
      }
    } catch (error: any) {
      setState(prev => ({
        ...prev,
        isMutating: false,
        error: error.message || 'Failed to call next customer',
      }));
      return null;
    }
  }, []);

  /**
   * Refreshes queue data
   */
  const refreshQueue = useCallback(async (): Promise<void> => {
    await loadQueueData();
  }, [loadQueueData]);

  /**
   * Clears the current error
   */
  const clearError = useCallback((): void => {
    setState(prev => ({ ...prev, error: null }));
  }, []);

  return {
    ...state,
    addWalkIn,
    serveCustomer,
    completeService,
    delayCustomer,
    markNoShow,
    removeFromQueue,
    callNextCustomer,
    refreshQueue,
    clearError,
  };
};