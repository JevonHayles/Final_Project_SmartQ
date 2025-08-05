/**
 * @fileoverview Analytics hook
 * @description Custom hook for managing analytics data (Staff only)
 */

import { useState, useEffect, useCallback } from 'react';
import { analyticsService, DashboardAnalytics, DailyMetrics, WeeklyMetrics, MonthlyMetrics } from '../services/analytics';

/** Analytics hook state */
interface UseAnalyticsState {
  /** Dashboard analytics data */
  dashboardData: DashboardAnalytics | null;
  /** Daily metrics */
  dailyMetrics: DailyMetrics | null;
  /** Weekly metrics */
  weeklyMetrics: WeeklyMetrics | null;
  /** Monthly metrics */
  monthlyMetrics: MonthlyMetrics | null;
  /** Whether analytics data is being loaded */
  isLoading: boolean;
  /** Current error message */
  error: string | null;
}

/** Analytics hook return type */
interface UseAnalyticsReturn extends UseAnalyticsState {
  /** Load dashboard analytics function */
  loadDashboardAnalytics: () => Promise<void>;
  /** Load daily metrics function */
  loadDailyMetrics: (date?: string) => Promise<void>;
  /** Load weekly metrics function */
  loadWeeklyMetrics: (weekStart?: string) => Promise<void>;
  /** Load monthly metrics function */
  loadMonthlyMetrics: (month?: string) => Promise<void>;
  /** Export report function */
  exportReport: (
    reportType: 'daily' | 'weekly' | 'monthly' | 'comprehensive',
    format: 'pdf' | 'excel' | 'csv',
    startDate: string,
    endDate: string
  ) => Promise<string | null>;
  /** Clear error function */
  clearError: () => void;
}

/**
 * Custom hook for analytics management (Staff only)
 * 
 * @returns Analytics state and functions
 * 
 * @example
 * const { 
 *   dashboardData, 
 *   isLoading, 
 *   loadDashboardAnalytics,
 *   exportReport 
 * } = useAnalytics();
 * 
 * useEffect(() => {
 *   loadDashboardAnalytics();
 * }, []);
 */
export const useAnalytics = (): UseAnalyticsReturn => {
  const [state, setState] = useState<UseAnalyticsState>({
    dashboardData: null,
    dailyMetrics: null,
    weeklyMetrics: null,
    monthlyMetrics: null,
    isLoading: false,
    error: null,
  });

  /**
   * Loads dashboard analytics on mount
   */
  useEffect(() => {
    loadDashboardAnalytics();
  }, []);

  /**
   * Loads dashboard analytics data
   */
  const loadDashboardAnalytics = useCallback(async (): Promise<void> => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const response = await analyticsService.getDashboardAnalytics();
      
      if (response.success && response.data) {
        setState(prev => ({
          ...prev,
          dashboardData: response.data!,
          isLoading: false,
          error: null,
        }));
      } else {
        setState(prev => ({
          ...prev,
          isLoading: false,
          error: response.error?.message || 'Failed to load dashboard analytics',
        }));
      }
    } catch (error: any) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error.message || 'Failed to load dashboard analytics',
      }));
    }
  }, []);

  /**
   * Loads daily metrics for a specific date
   */
  const loadDailyMetrics = useCallback(async (date?: string): Promise<void> => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const response = await analyticsService.getDailyMetrics(date);
      
      if (response.success && response.data) {
        setState(prev => ({
          ...prev,
          dailyMetrics: response.data!,
          isLoading: false,
          error: null,
        }));
      } else {
        setState(prev => ({
          ...prev,
          isLoading: false,
          error: response.error?.message || 'Failed to load daily metrics',
        }));
      }
    } catch (error: any) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error.message || 'Failed to load daily metrics',
      }));
    }
  }, []);

  /**
   * Loads weekly metrics for a specific week
   */
  const loadWeeklyMetrics = useCallback(async (weekStart?: string): Promise<void> => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const response = await analyticsService.getWeeklyMetrics(weekStart);
      
      if (response.success && response.data) {
        setState(prev => ({
          ...prev,
          weeklyMetrics: response.data!,
          isLoading: false,
          error: null,
        }));
      } else {
        setState(prev => ({
          ...prev,
          isLoading: false,
          error: response.error?.message || 'Failed to load weekly metrics',
        }));
      }
    } catch (error: any) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error.message || 'Failed to load weekly metrics',
      }));
    }
  }, []);

  /**
   * Loads monthly metrics for a specific month
   */
  const loadMonthlyMetrics = useCallback(async (month?: string): Promise<void> => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const response = await analyticsService.getMonthlyMetrics(month);
      
      if (response.success && response.data) {
        setState(prev => ({
          ...prev,
          monthlyMetrics: response.data!,
          isLoading: false,
          error: null,
        }));
      } else {
        setState(prev => ({
          ...prev,
          isLoading: false,
          error: response.error?.message || 'Failed to load monthly metrics',
        }));
      }
    } catch (error: any) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error.message || 'Failed to load monthly metrics',
      }));
    }
  }, []);

  /**
   * Exports an analytics report
   */
  const exportReport = useCallback(async (
    reportType: 'daily' | 'weekly' | 'monthly' | 'comprehensive',
    format: 'pdf' | 'excel' | 'csv',
    startDate: string,
    endDate: string
  ): Promise<string | null> => {
    setState(prev => ({ ...prev, error: null }));

    try {
      const response = await analyticsService.exportReport(reportType, format, startDate, endDate);
      
      if (response.success && response.data) {
        return response.data.downloadUrl;
      } else {
        setState(prev => ({
          ...prev,
          error: response.error?.message || 'Failed to export report',
        }));
        return null;
      }
    } catch (error: any) {
      setState(prev => ({
        ...prev,
        error: error.message || 'Failed to export report',
      }));
      return null;
    }
  }, []);

  /**
   * Clears the current error
   */
  const clearError = useCallback((): void => {
    setState(prev => ({ ...prev, error: null }));
  }, []);

  return {
    ...state,
    loadDashboardAnalytics,
    loadDailyMetrics,
    loadWeeklyMetrics,
    loadMonthlyMetrics,
    exportReport,
    clearError,
  };
};