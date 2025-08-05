/**
 * @fileoverview Locations hook
 * @description Custom hook for managing location data (parishes, branches, services)
 */

import { useState, useEffect, useCallback } from 'react';
import { locationsService } from '../services/locations';
import { Parish, Branch, Service } from '../data/locationData';

/** Locations hook state */
interface UseLocationsState {
  /** List of all parishes */
  parishes: Parish[];
  /** List of branches (filtered by parish if applicable) */
  branches: Branch[];
  /** List of available services */
  services: Service[];
  /** Whether location data is being loaded */
  isLoading: boolean;
  /** Current error message */
  error: string | null;
}

/** Locations hook return type */
interface UseLocationsReturn extends UseLocationsState {
  /** Load parishes function */
  loadParishes: () => Promise<void>;
  /** Load branches function */
  loadBranches: (parishId?: string) => Promise<void>;
  /** Load services function */
  loadServices: (branchId?: string) => Promise<void>;
  /** Get branch by ID function */
  getBranchById: (branchId: string) => Branch | undefined;
  /** Get service by ID function */
  getServiceById: (serviceId: string) => Service | undefined;
  /** Get parish by ID function */
  getParishById: (parishId: string) => Parish | undefined;
  /** Clear error function */
  clearError: () => void;
}

/**
 * Custom hook for locations management
 * 
 * @returns Locations state and functions
 * 
 * @example
 * const { 
 *   parishes, 
 *   branches, 
 *   services, 
 *   loadBranches,
 *   getBranchById 
 * } = useLocations();
 * 
 * useEffect(() => {
 *   loadBranches(selectedParishId);
 * }, [selectedParishId]);
 */
export const useLocations = (): UseLocationsReturn => {
  const [state, setState] = useState<UseLocationsState>({
    parishes: [],
    branches: [],
    services: [],
    isLoading: false,
    error: null,
  });

  /**
   * Loads initial location data on mount
   */
  useEffect(() => {
    loadInitialData();
  }, []);

  /**
   * Loads initial parishes and services data
   */
  const loadInitialData = useCallback(async (): Promise<void> => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const [parishesResponse, servicesResponse] = await Promise.all([
        locationsService.getParishes(),
        locationsService.getServices()
      ]);
      
      if (parishesResponse.success && servicesResponse.success) {
        setState(prev => ({
          ...prev,
          parishes: parishesResponse.data || [],
          services: servicesResponse.data || [],
          isLoading: false,
          error: null,
        }));
      } else {
        setState(prev => ({
          ...prev,
          isLoading: false,
          error: parishesResponse.error?.message || servicesResponse.error?.message || 'Failed to load location data',
        }));
      }
    } catch (error: any) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error.message || 'Failed to load location data',
      }));
    }
  }, []);

  /**
   * Loads parishes data
   */
  const loadParishes = useCallback(async (): Promise<void> => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const response = await locationsService.getParishes();
      
      if (response.success && response.data) {
        setState(prev => ({
          ...prev,
          parishes: response.data!,
          isLoading: false,
          error: null,
        }));
      } else {
        setState(prev => ({
          ...prev,
          isLoading: false,
          error: response.error?.message || 'Failed to load parishes',
        }));
      }
    } catch (error: any) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error.message || 'Failed to load parishes',
      }));
    }
  }, []);

  /**
   * Loads branches data, optionally filtered by parish
   */
  const loadBranches = useCallback(async (parishId?: string): Promise<void> => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const response = await locationsService.getBranches(parishId);
      
      if (response.success && response.data) {
        setState(prev => ({
          ...prev,
          branches: response.data!,
          isLoading: false,
          error: null,
        }));
      } else {
        setState(prev => ({
          ...prev,
          isLoading: false,
          error: response.error?.message || 'Failed to load branches',
        }));
      }
    } catch (error: any) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error.message || 'Failed to load branches',
      }));
    }
  }, []);

  /**
   * Loads services data, optionally filtered by branch
   */
  const loadServices = useCallback(async (branchId?: string): Promise<void> => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const response = await locationsService.getServices(branchId);
      
      if (response.success && response.data) {
        setState(prev => ({
          ...prev,
          services: response.data!,
          isLoading: false,
          error: null,
        }));
      } else {
        setState(prev => ({
          ...prev,
          isLoading: false,
          error: response.error?.message || 'Failed to load services',
        }));
      }
    } catch (error: any) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error.message || 'Failed to load services',
      }));
    }
  }, []);

  /**
   * Gets a branch by ID from the current branches list
   */
  const getBranchById = useCallback((branchId: string): Branch | undefined => {
    return state.branches.find(branch => branch.id === branchId);
  }, [state.branches]);

  /**
   * Gets a service by ID from the current services list
   */
  const getServiceById = useCallback((serviceId: string): Service | undefined => {
    return state.services.find(service => service.id === serviceId);
  }, [state.services]);

  /**
   * Gets a parish by ID from the current parishes list
   */
  const getParishById = useCallback((parishId: string): Parish | undefined => {
    return state.parishes.find(parish => parish.id === parishId);
  }, [state.parishes]);

  /**
   * Clears the current error
   */
  const clearError = useCallback((): void => {
    setState(prev => ({ ...prev, error: null }));
  }, []);

  return {
    ...state,
    loadParishes,
    loadBranches,
    loadServices,
    getBranchById,
    getServiceById,
    getParishById,
    clearError,
  };
};