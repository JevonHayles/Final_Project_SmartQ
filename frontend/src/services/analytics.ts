/**
 * @fileoverview Analytics API service
 * @description Handles analytics data retrieval for staff dashboards and reporting
 */

import { apiClient, ApiResponse } from './api';

/** Daily analytics metrics */
export interface DailyMetrics {
  /** Date for these metrics */
  date: string;
  /** Total customers served */
  totalServed: number;
  /** Average wait time in minutes */
  averageWaitTime: number;
  /** Number of walk-in customers */
  walkIns: number;
  /** Number of scheduled appointments */
  appointments: number;
  /** Number of no-shows */
  noShows: number;
  /** Service efficiency percentage */
  efficiency: number;
}

/** Weekly analytics metrics */
export interface WeeklyMetrics {
  /** Week start date */
  weekStart: string;
  /** Week end date */
  weekEnd: string;
  /** Total customers served this week */
  totalServed: number;
  /** Average customers served per day */
  averageDaily: number;
  /** Busiest day of the week */
  peakDay: string;
  /** Best efficiency percentage achieved */
  bestEfficiency: number;
  /** Total walk-ins this week */
  totalWalkIns: number;
  /** Total scheduled appointments this week */
  totalAppointments: number;
}

/** Monthly analytics metrics */
export interface MonthlyMetrics {
  /** Month and year */
  month: string;
  /** Year */
  year: number;
  /** Total customers served this month */
  totalServed: number;
  /** Average customers served per day */
  averageDaily: number;
  /** Growth rate compared to previous month */
  growthRate: number;
  /** Customer satisfaction rating */
  customerSatisfaction: number;
  /** Number of repeat customers */
  repeatCustomers: number;
  /** Number of new customers */
  newCustomers: number;
}

/** Peak hours analysis data */
export interface PeakHourData {
  /** Hour in 12-hour format (e.g., "10:00 AM") */
  hour: string;
  /** Number of customers served in this hour */
  customerCount: number;
  /** Average wait time for this hour */
  averageWaitTime: number;
}

/** Service breakdown analytics */
export interface ServiceBreakdown {
  /** Service name */
  serviceName: string;
  /** Number of customers served */
  customerCount: number;
  /** Percentage of total services */
  percentage: number;
  /** Average service time in minutes */
  averageServiceTime: number;
}

/** Staff performance metrics */
export interface StaffPerformance {
  /** Staff member ID */
  staffId: string;
  /** Staff member name */
  staffName: string;
  /** Number of customers served */
  customersServed: number;
  /** Average service time in minutes */
  averageServiceTime: number;
  /** Efficiency percentage */
  efficiency: number;
  /** Customer satisfaction rating */
  customerRating: number;
}

/** Dashboard analytics summary */
export interface DashboardAnalytics {
  /** Current date metrics */
  today: DailyMetrics;
  /** Current week metrics */
  thisWeek: WeeklyMetrics;
  /** Current month metrics */
  thisMonth: MonthlyMetrics;
  /** Peak hours for today */
  peakHours: PeakHourData[];
  /** Service breakdown for current period */
  serviceBreakdown: ServiceBreakdown[];
  /** Top performing staff */
  topStaff: StaffPerformance[];
}

/**
 * Analytics service class (Staff only)
 */
export class AnalyticsService {
  /**
   * Gets comprehensive dashboard analytics
   * @returns Promise resolving to dashboard analytics data
   * 
   * @example
   * const response = await analyticsService.getDashboardAnalytics();
   */
  async getDashboardAnalytics(): Promise<ApiResponse<DashboardAnalytics>> {
    return apiClient.get<DashboardAnalytics>('/analytics/dashboard');
  }

  /**
   * Gets daily metrics for a specific date
   * @param date - Date in YYYY-MM-DD format (defaults to today)
   * @returns Promise resolving to daily metrics
   * 
   * @example
   * const response = await analyticsService.getDailyMetrics('2024-01-15');
   */
  async getDailyMetrics(date?: string): Promise<ApiResponse<DailyMetrics>> {
    const params = date ? { date } : {};
    return apiClient.get<DailyMetrics>('/analytics/daily', params);
  }

  /**
   * Gets weekly metrics for a specific week
   * @param weekStart - Week start date in YYYY-MM-DD format (defaults to current week)
   * @returns Promise resolving to weekly metrics
   * 
   * @example
   * const response = await analyticsService.getWeeklyMetrics('2024-01-15');
   */
  async getWeeklyMetrics(weekStart?: string): Promise<ApiResponse<WeeklyMetrics>> {
    const params = weekStart ? { week_start: weekStart } : {};
    return apiClient.get<WeeklyMetrics>('/analytics/weekly', params);
  }

  /**
   * Gets monthly metrics for a specific month
   * @param month - Month in YYYY-MM format (defaults to current month)
   * @returns Promise resolving to monthly metrics
   * 
   * @example
   * const response = await analyticsService.getMonthlyMetrics('2024-01');
   */
  async getMonthlyMetrics(month?: string): Promise<ApiResponse<MonthlyMetrics>> {
    const params = month ? { month } : {};
    return apiClient.get<MonthlyMetrics>('/analytics/monthly', params);
  }

  /**
   * Gets peak hours analysis for a date range
   * @param startDate - Start date in YYYY-MM-DD format
   * @param endDate - End date in YYYY-MM-DD format
   * @returns Promise resolving to peak hours data
   * 
   * @example
   * const response = await analyticsService.getPeakHours('2024-01-01', '2024-01-31');
   */
  async getPeakHours(startDate: string, endDate: string): Promise<ApiResponse<PeakHourData[]>> {
    return apiClient.get<PeakHourData[]>('/analytics/peak-hours', {
      start_date: startDate,
      end_date: endDate
    });
  }

  /**
   * Gets service breakdown analytics
   * @param period - Time period ('daily' | 'weekly' | 'monthly')
   * @param date - Specific date for the period
   * @returns Promise resolving to service breakdown data
   * 
   * @example
   * const response = await analyticsService.getServiceBreakdown('weekly', '2024-01-15');
   */
  async getServiceBreakdown(
    period: 'daily' | 'weekly' | 'monthly',
    date?: string
  ): Promise<ApiResponse<ServiceBreakdown[]>> {
    const params: Record<string, string> = { period };
    if (date) params.date = date;
    
    return apiClient.get<ServiceBreakdown[]>('/analytics/services', params);
  }

  /**
   * Gets staff performance metrics
   * @param period - Time period ('daily' | 'weekly' | 'monthly')
   * @param date - Specific date for the period
   * @returns Promise resolving to staff performance data
   * 
   * @example
   * const response = await analyticsService.getStaffPerformance('monthly', '2024-01-01');
   */
  async getStaffPerformance(
    period: 'daily' | 'weekly' | 'monthly',
    date?: string
  ): Promise<ApiResponse<StaffPerformance[]>> {
    const params: Record<string, string> = { period };
    if (date) params.date = date;
    
    return apiClient.get<StaffPerformance[]>('/analytics/staff', params);
  }

  /**
   * Exports analytics report
   * @param reportType - Type of report to export
   * @param format - Export format ('pdf' | 'excel' | 'csv')
   * @param startDate - Report start date
   * @param endDate - Report end date
   * @returns Promise resolving to download URL
   * 
   * @example
   * const response = await analyticsService.exportReport(
   *   'comprehensive',
   *   'pdf',
   *   '2024-01-01',
   *   '2024-01-31'
   * );
   */
  async exportReport(
    reportType: 'daily' | 'weekly' | 'monthly' | 'comprehensive',
    format: 'pdf' | 'excel' | 'csv',
    startDate: string,
    endDate: string
  ): Promise<ApiResponse<{ downloadUrl: string; expiresAt: string }>> {
    return apiClient.post<{ downloadUrl: string; expiresAt: string }>('/analytics/export', {
      report_type: reportType,
      format,
      start_date: startDate,
      end_date: endDate
    });
  }

  /**
   * Gets real-time queue metrics
   * @returns Promise resolving to current queue metrics
   */
  async getRealTimeMetrics(): Promise<ApiResponse<{
    currentQueueSize: number;
    averageWaitTime: number;
    customersServedToday: number;
    currentlyServing: number;
  }>> {
    return apiClient.get('/analytics/realtime');
  }

  /**
   * Gets customer satisfaction metrics
   * @param period - Time period for metrics
   * @param date - Specific date for the period
   * @returns Promise resolving to satisfaction data
   */
  async getCustomerSatisfaction(
    period: 'daily' | 'weekly' | 'monthly',
    date?: string
  ): Promise<ApiResponse<{
    averageRating: number;
    totalResponses: number;
    ratingDistribution: { rating: number; count: number }[];
  }>> {
    const params: Record<string, string> = { period };
    if (date) params.date = date;
    
    return apiClient.get('/analytics/satisfaction', params);
  }
}

/** Default analytics service instance */
export const analyticsService = new AnalyticsService();