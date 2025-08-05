/**
 * @fileoverview Analytics dashboard for staff performance tracking
 * @description Comprehensive analytics interface showing performance metrics,
 * trends, and insights for staff members and queue management.
 */

import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Clock, 
  Calendar,
  Download,
  Filter,
  RefreshCw,
  CheckCircle,
  AlertCircle,
  UserPlus,
  Target
} from 'lucide-react';
import { Button } from '../../ui/Button';

// Mock analytics data for demonstration
const mockAnalyticsData = {
  dailyMetrics: {
    totalServed: 45,
    averageWaitTime: 18,
    walkIns: 12,
    appointments: 33,
    noShows: 3,
    efficiency: 89
  },
  weeklyMetrics: {
    totalServed: 287,
    averageDaily: 41,
    peakDay: 'Wednesday',
    bestEfficiency: 94,
    totalWalkIns: 78,
    totalAppointments: 209
  },
  monthlyMetrics: {
    totalServed: 1156,
    averageDaily: 37,
    growthRate: 12,
    customerSatisfaction: 4.6,
    repeatCustomers: 23,
    newCustomers: 89
  },
  peakHours: [
    { hour: '9:00 AM', count: 8, waitTime: 12 },
    { hour: '10:00 AM', count: 12, waitTime: 15 },
    { hour: '11:00 AM', count: 15, waitTime: 22 },
    { hour: '1:00 PM', count: 10, waitTime: 18 },
    { hour: '2:00 PM', count: 14, waitTime: 20 },
    { hour: '3:00 PM', count: 11, waitTime: 16 },
    { hour: '4:00 PM', count: 7, waitTime: 14 }
  ],
  serviceBreakdown: [
    { service: 'Tax Consultation', count: 89, percentage: 35, avgTime: 25 },
    { service: 'License Renewal', count: 67, percentage: 26, avgTime: 15 },
    { service: 'Document Processing', count: 45, percentage: 18, avgTime: 20 },
    { service: 'General Inquiry', count: 34, percentage: 13, avgTime: 10 },
    { service: 'Permit Application', count: 20, percentage: 8, avgTime: 30 }
  ],
  agentPerformance: [
    { name: 'Sarah Johnson', served: 156, avgTime: 16, efficiency: 94, rating: 4.8 },
    { name: 'Michael Chen', served: 142, avgTime: 18, efficiency: 91, rating: 4.7 },
    { name: 'Emily Rodriguez', served: 138, avgTime: 19, efficiency: 88, rating: 4.6 },
    { name: 'David Kim', served: 134, avgTime: 17, efficiency: 92, rating: 4.7 }
  ]
};

/**
 * Analytics dashboard component showing comprehensive performance metrics
 * 
 * Features:
 * - Multi-period performance views (daily, weekly, monthly)
 * - Peak hours analysis with visual charts
 * - Service breakdown and popularity metrics
 * - Individual agent performance tracking
 * - Export functionality for reports
 * - Key insights and recommendations
 * 
 * @returns Analytics dashboard interface
 */
export const Analytics: React.FC = () => {
  // Component state
  const [selectedPeriod, setSelectedPeriod] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [isLoading, setIsLoading] = useState(false);

  /**
   * Refreshes analytics data
   */
  const handleRefreshData = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
  };

  /**
   * Exports analytics report
   */
  const handleExportReport = () => {
    console.log('Exporting analytics report...');
  };

  /**
   * Gets metrics for the currently selected period
   * @returns Metrics object for the selected period
   */
  const getCurrentMetrics = () => {
    switch (selectedPeriod) {
      case 'weekly': return mockAnalyticsData.weeklyMetrics;
      case 'monthly': return mockAnalyticsData.monthlyMetrics;
      default: return mockAnalyticsData.dailyMetrics;
    }
  };

  const metrics = getCurrentMetrics();

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
          <p className="text-gray-600 mt-1">Performance metrics and insights</p>
        </div>
        <div className="flex space-x-3">
          <Button
            variant="outline"
            onClick={handleRefreshData}
            isLoading={isLoading}
            className="flex items-center"
          >
            <RefreshCw size={16} className="mr-2" />
            Refresh
          </Button>
          <Button
            variant="primary"
            onClick={handleExportReport}
            className="flex items-center"
          >
            <Download size={16} className="mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Period Selector */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Performance Overview</h2>
          <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
            {['daily', 'weekly', 'monthly'].map((period) => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period as any)}
                className={`
                  px-4 py-2 text-sm font-medium rounded-md transition-all capitalize
                  ${selectedPeriod === period
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                  }
                `}
              >
                {period}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                {selectedPeriod === 'daily' ? 'Served Today' : 
                 selectedPeriod === 'weekly' ? 'Served This Week' : 'Served This Month'}
              </p>
              <p className="text-2xl font-bold text-gray-900">{metrics.totalServed}</p>
              {selectedPeriod !== 'daily' && (
                <p className="text-sm text-gray-500">Avg: {metrics.averageDaily}/day</p>
              )}
            </div>
            <Users className="h-8 w-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg Wait Time</p>
              <p className="text-2xl font-bold text-gray-900">{metrics.averageWaitTime}m</p>
              {selectedPeriod === 'weekly' && (
                <p className="text-sm text-green-600">Best: {mockAnalyticsData.weeklyMetrics.bestEfficiency}%</p>
              )}
            </div>
            <Clock className="h-8 w-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-orange-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                {selectedPeriod === 'monthly' ? 'Growth Rate' : 'Efficiency'}
              </p>
              <p className="text-2xl font-bold text-gray-900">
                {selectedPeriod === 'monthly' ? `${metrics.growthRate}%` : `${metrics.efficiency}%`}
              </p>
              {selectedPeriod === 'weekly' && (
                <p className="text-sm text-gray-500">Peak: {mockAnalyticsData.weeklyMetrics.peakDay}</p>
              )}
            </div>
            <TrendingUp className="h-8 w-8 text-orange-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                {selectedPeriod === 'monthly' ? 'Satisfaction' : 'Walk-ins'}
              </p>
              <p className="text-2xl font-bold text-gray-900">
                {selectedPeriod === 'monthly' ? `${metrics.customerSatisfaction}/5` : metrics.walkIns}
              </p>
              {selectedPeriod === 'monthly' && (
                <p className="text-sm text-gray-500">New: {mockAnalyticsData.monthlyMetrics.newCustomers}</p>
              )}
            </div>
            {selectedPeriod === 'monthly' ? (
              <Target className="h-8 w-8 text-purple-500" />
            ) : (
              <UserPlus className="h-8 w-8 text-purple-500" />
            )}
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Peak Hours Chart */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Peak Hours Analysis</h3>
          <div className="space-y-3">
            {mockAnalyticsData.peakHours.map((hour, index) => (
              <div key={hour.hour} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-sm font-medium text-gray-700 w-16">{hour.hour}</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-2 w-32">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${(hour.count / 15) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <span>{hour.count} customers</span>
                  <span>{hour.waitTime}m wait</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Service Breakdown */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Service Breakdown</h3>
          <div className="space-y-4">
            {mockAnalyticsData.serviceBreakdown.map((service, index) => (
              <div key={service.service} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">{service.service}</span>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <span>{service.count} ({service.percentage}%)</span>
                    <span>~{service.avgTime}m</span>
                  </div>
                </div>
                <div className="bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${service.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Agent Performance */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Agent Performance</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Agent
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customers Served
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Avg Service Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Efficiency
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Rating
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {mockAnalyticsData.agentPerformance.map((agent, index) => (
                <tr key={agent.name} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                          <span className="text-blue-600 font-medium text-sm">
                            {agent.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{agent.name}</div>
                        <div className="text-sm text-gray-500">Staff Member</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {agent.served}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {agent.avgTime}m
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-1 bg-gray-200 rounded-full h-2 w-16 mr-2">
                        <div 
                          className="bg-green-600 h-2 rounded-full"
                          style={{ width: `${agent.efficiency}%` }}
                        />
                      </div>
                      <span className="text-sm text-gray-900">{agent.efficiency}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span className="text-sm text-gray-900 mr-1">{agent.rating}</span>
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className={i < Math.floor(agent.rating) ? 'text-yellow-400' : 'text-gray-300'}>
                            ★
                          </span>
                        ))}
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Additional Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h4 className="font-medium text-gray-900 mb-3 flex items-center">
            <CheckCircle className="mr-2 text-green-500" size={16} />
            Today's Highlights
          </h4>
          <div className="space-y-2 text-sm text-gray-600">
            <p>• Peak hour: 11:00 AM (15 customers)</p>
            <p>• Shortest wait: 5 minutes</p>
            <p>• Most popular service: Tax Consultation</p>
            <p>• Zero no-shows in morning shift</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h4 className="font-medium text-gray-900 mb-3 flex items-center">
            <AlertCircle className="mr-2 text-orange-500" size={16} />
            Areas for Improvement
          </h4>
          <div className="space-y-2 text-sm text-gray-600">
            <p>• Afternoon wait times above target</p>
            <p>• 3 no-shows today</p>
            <p>• Document processing taking longer</p>
            <p>• Consider additional staff at 2 PM</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h4 className="font-medium text-gray-900 mb-3 flex items-center">
            <TrendingUp className="mr-2 text-blue-500" size={16} />
            Weekly Trends
          </h4>
          <div className="space-y-2 text-sm text-gray-600">
            <p>• 12% increase in walk-ins</p>
            <p>• Wednesday is busiest day</p>
            <p>• Customer satisfaction up 0.3 points</p>
            <p>• Average efficiency: 89%</p>
          </div>
        </div>
      </div>
    </div>
  );
};