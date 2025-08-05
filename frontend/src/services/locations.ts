/**
 * @fileoverview Locations API service
 * @description Handles parish, branch, and service data retrieval
 */

import { apiClient, ApiResponse } from './api';
import { Parish, Branch, Service } from '../data/locationData';

/**
 * Locations service class
 */
export class LocationsService {
  /**
   * Gets all parishes
   * @returns Promise resolving to parishes list
   * 
   * @example
   * const response = await locationsService.getParishes();
   */
  async getParishes(): Promise<ApiResponse<Parish[]>> {
    try {
      console.log('Fetching parishes from API...');
      return await apiClient.get<Parish[]>('/parishes');
    } catch (error) {
      console.error('Get parishes API call failed:', error);
      throw error;
    }
  }

  /**
   * Gets all branches or branches filtered by parish
   * @param parishId - Optional parish ID to filter branches
   * @returns Promise resolving to branches list
   * 
   * @example
   * const response = await locationsService.getBranches('parish-123');
   */
  async getBranches(parishId?: string): Promise<ApiResponse<Branch[]>> {
    try {
      const params = parishId ? { parish_id: parishId } : {};
      console.log('Fetching branches from API with params:', params);
      return await apiClient.get<Branch[]>('/branches', params);
    } catch (error) {
      console.error('Get branches API call failed:', error);
      throw error;
    }
  }

  /**
   * Gets a specific branch by ID
   * @param branchId - Branch ID
   * @returns Promise resolving to branch details
   */
  async getBranch(branchId: string): Promise<ApiResponse<Branch>> {
    try {
      console.log('Fetching branch by ID:', branchId);
      return await apiClient.get<Branch>(`/branches/${branchId}`);
    } catch (error) {
      console.error('Get branch API call failed:', error);
      throw error;
    }
  }

  /**
   * Gets all available services
   * @param branchId - Optional branch ID to filter services
   * @returns Promise resolving to services list
   * 
   * @example
   * const response = await locationsService.getServices('branch-123');
   */
  async getServices(branchId?: string): Promise<ApiResponse<Service[]>> {
    try {
      const params = branchId ? { branch_id: branchId } : {};
      console.log('Fetching services from API with params:', params);
      return await apiClient.get<Service[]>('/services', params);
    } catch (error) {
      console.error('Get services API call failed:', error);
      throw error;
    }
  }

  /**
   * Gets a specific service by ID
   * @param serviceId - Service ID
   * @returns Promise resolving to service details
   */
  async getService(serviceId: string): Promise<ApiResponse<Service>> {
    return apiClient.get<Service>(`/services/${serviceId}`);
  }

  /**
   * Gets branch operating hours
   * @param branchId - Branch ID
   * @returns Promise resolving to operating hours
   */
  async getBranchHours(branchId: string): Promise<ApiResponse<{
    monday: { open: string; close: string; isOpen: boolean };
    tuesday: { open: string; close: string; isOpen: boolean };
    wednesday: { open: string; close: string; isOpen: boolean };
    thursday: { open: string; close: string; isOpen: boolean };
    friday: { open: string; close: string; isOpen: boolean };
    saturday: { open: string; close: string; isOpen: boolean };
    sunday: { open: string; close: string; isOpen: boolean };
    holidays: string[];
  }>> {
    return apiClient.get(`/branches/${branchId}/hours`);
  }

  /**
   * Gets branch staff information
   * @param branchId - Branch ID
   * @returns Promise resolving to staff list
   */
  async getBranchStaff(branchId: string): Promise<ApiResponse<{
    id: string;
    name: string;
    specialization: string;
    isAvailable: boolean;
    services: string[];
  }[]>> {
    return apiClient.get(`/branches/${branchId}/staff`);
  }

  /**
   * Searches locations by name or address
   * @param query - Search query
   * @param type - Type of location to search ('parish' | 'branch' | 'all')
   * @returns Promise resolving to search results
   */
  async searchLocations(
    query: string,
    type: 'parish' | 'branch' | 'all' = 'all'
  ): Promise<ApiResponse<{
    parishes: Parish[];
    branches: Branch[];
  }>> {
    return apiClient.get('/locations/search', { q: query, type });
  }
}

/** Default locations service instance */
export const locationsService = new LocationsService();