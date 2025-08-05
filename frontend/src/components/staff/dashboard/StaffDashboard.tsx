/**
 * @fileoverview Staff dashboard overview component
 * @description Main dashboard interface for staff members showing queue status,
 * current service information, and quick action controls.
 */

import React, { useState } from 'react';
import { 
  Users, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  TrendingUp,
  UserPlus,
  Play,
  Pause,
  BarChart3,
  Calendar,
  XCircle,
  RefreshCw
} from 'lucide-react';
import { Button } from '../../ui/Button';

interface StaffDashboardProps {
  /** Callback to navigate to queue management page */
  onNavigateToQueue?: () => void;
}

// Mock data for staff dashboard
const mockStaffData = {
  currentQueue: {
    totalInQueue: 12,
    currentlyServing: {
      name: 'John Doe',
      service: 'Tax Consultation',
      waitTime: 15,
      ticketNumber: 'A001',
      phone: '+1 (555) 123-4567',
      appointmentTime: '10:00 AM'
    },
    nextInLine: {
      name: 'Jane Smith',
      service: 'License Renewal',
      ticketNumber: 'A002',
      phone: '+1 (555) 987-6543',
      appointmentTime: '10:30 AM'
    }
  },
  dailyStats: {
    usersServed: 23,
    averageWaitTime: 18,
    totalWalkIns: 8,
    queueStatus: 'active' as const
  },
  weeklyStats: {
    totalServed: 156,
    averageDaily: 22,
    peakHour: '10:00 AM',
    efficiency: 87
  }
};

/**
 * Staff dashboard component showing queue overview and quick actions
 * 
 * Features:
 * - Real-time queue status and controls
 * - Current service management
 * - Daily and weekly performance metrics
 * - Quick action buttons for common tasks
 * - Recent activity feed
 * 
 * @param onNavigateToQueue - Function to navigate to full queue management
 */
export const StaffDashboard: React.FC<StaffDashboardProps> = ({ onNavigateToQueue }) => {
  // Component state
  const [isServing, setIsServing] = useState(true);
  const [queueStatus, setQueueStatus] = useState<'active' | 'paused' | 'closed'>('active');
  const [isLoading, setIsLoading] = useState(false);

  /**
   * Handles marking current customer as served
   */
  const handleMarkAsServed = async () => {
    setIsLoading(true);
    // Mock API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Marking current user as served');
    setIsLoading(false);
  };

  /**
   * Handles calling the next customer in queue
   */
  const handleCallNext = async () => {
    setIsLoading(true);
    // Mock API call
    await new Promise(resolve => setTimeout(resolve, 800));
    console.log('Calling next user in queue');
    setIsLoading(false);
  };

  /**
   * Handles delaying current appointment
   */
  const handleDelayAppointment = () => {
    console.log('Delaying current appointment');
  };

  /**
   * Toggles queue between active and paused states
   */
  const handleToggleQueue = () => {
    const newStatus = queueStatus === 'active' ? 'paused' : 'active';
    setQueueStatus(newStatus);
  };

  /**
   * Closes the queue for new appointments
   */
  const handleCloseQueue = () => {
    setQueueStatus('closed');
  };

  /**
   * Gets appropriate styling for queue status
   * @param status - Current queue status
   * @returns CSS classes for status display
   */
  const getQueueStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'paused': return 'bg-yellow-100 text-yellow-800';
      case 'closed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">Staff Dashboard</h1>
            <p className="text-blue-100">
              Manage your queue and serve customers efficiently
            </p>
          </div>
          <div className="text-right">
            <p className="text-blue-100 text-sm">Queue Status</p>
            <span className={`
              inline-flex px-3 py-1 rounded-full text-sm font-medium
              ${queueStatus === 'active' ? 'bg-green-500 text-white' : 
                queueStatus === 'paused' ? 'bg-yellow-500 text-white' : 
                'bg-red-500 text-white'}
            `}>
              {queueStatus.charAt(0).toUpperCase() + queueStatus.slice(1)}
            </span>
          </div>
        </div>
      </div>

      {/* Quick Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">In Queue</p>
              <p className="text-2xl font-bold text-gray-900">
                {mockStaffData.currentQueue.totalInQueue}
              </p>
            </div>
            <Users className="h-8 w-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Served Today</p>
              <p className="text-2xl font-bold text-gray-900">
                {mockStaffData.dailyStats.usersServed}
              </p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-orange-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg Wait Time</p>
              <p className="text-2xl font-bold text-gray-900">
                {mockStaffData.dailyStats.averageWaitTime}m
              </p>
            </div>
            <Clock className="h-8 w-8 text-orange-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Walk-ins</p>
              <p className="text-2xl font-bold text-gray-900">
                {mockStaffData.dailyStats.totalWalkIns}
              </p>
            </div>
            <UserPlus className="h-8 w-8 text-purple-500" />
          </div>
        </div>
      </div>

      {/* Current Service & Queue Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Currently Serving */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Currently Serving</h2>
          
          {mockStaffData.currentQueue.currentlyServing ? (
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-medium text-blue-900">
                    Ticket #{mockStaffData.currentQueue.currentlyServing.ticketNumber}
                  </h3>
                  <span className="text-sm text-blue-600">
                    {mockStaffData.currentQueue.currentlyServing.appointmentTime}
                  </span>
                </div>
                <div className="space-y-2">
                  <p className="text-blue-800 font-medium">{mockStaffData.currentQueue.currentlyServing.name}</p>
                  <p className="text-sm text-blue-600">{mockStaffData.currentQueue.currentlyServing.service}</p>
                  <p className="text-sm text-blue-600">{mockStaffData.currentQueue.currentlyServing.phone}</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-sm text-blue-600">Wait Time:</span>
                    <span className="text-lg font-bold text-blue-900">
                      {mockStaffData.currentQueue.currentlyServing.waitTime}m
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                <Button
                  variant="primary"
                  onClick={handleMarkAsServed}
                  isLoading={isLoading}
                  className="flex items-center justify-center"
                >
                  <CheckCircle size={16} className="mr-2" />
                  Mark as Served
                </Button>
                <Button
                  variant="secondary"
                  onClick={handleDelayAppointment}
                  className="flex items-center justify-center"
                >
                  <Clock size={16} className="mr-2" />
                  Delay
                </Button>
                <Button
                  variant="outline"
                  onClick={() => console.log('No show')}
                  className="flex items-center justify-center text-red-600 border-red-300 hover:bg-red-50"
                >
                  <XCircle size={16} className="mr-2" />
                  No Show
                </Button>
              </div>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <Users className="mx-auto h-12 w-12 mb-4" />
              <p>No one currently being served</p>
            </div>
          )}
        </div>

        {/* Next in Line & Queue Controls */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Queue Controls</h2>
          
          {/* Next in Line */}
          {mockStaffData.currentQueue.nextInLine && (
            <div className="mb-4 p-4 bg-green-50 rounded-lg">
              <h3 className="font-medium text-green-900 mb-2">Next in Line</h3>
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-green-800 font-medium">
                    Ticket #{mockStaffData.currentQueue.nextInLine.ticketNumber}
                  </span>
                  <span className="text-sm text-green-600">
                    {mockStaffData.currentQueue.nextInLine.appointmentTime}
                  </span>
                </div>
                <p className="text-green-700">{mockStaffData.currentQueue.nextInLine.name}</p>
                <p className="text-sm text-green-600">{mockStaffData.currentQueue.nextInLine.service}</p>
                <p className="text-sm text-green-600">{mockStaffData.currentQueue.nextInLine.phone}</p>
              </div>
            </div>
          )}
          
          {/* Control Buttons */}
          <div className="space-y-3">
            <Button
              variant="primary"
              onClick={handleCallNext}
              isLoading={isLoading}
              className="w-full flex items-center justify-center"
              disabled={!mockStaffData.currentQueue.nextInLine}
            >
              <Play size={16} className="mr-2" />
              Call Next User
            </Button>
            
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant={queueStatus === 'active' ? 'secondary' : 'primary'}
                onClick={handleToggleQueue}
                className="flex items-center justify-center"
              >
                {queueStatus === 'active' ? (
                  <>
                    <Pause size={16} className="mr-2" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play size={16} className="mr-2" />
                    Resume
                  </>
                )}
              </Button>
              
              <Button
                variant="outline"
                onClick={handleCloseQueue}
                className="flex items-center justify-center text-red-600 border-red-300 hover:bg-red-50"
              >
                <XCircle size={16} className="mr-2" />
                Close Queue
              </Button>
            </div>
            
            <Button
              variant="outline"
              onClick={onNavigateToQueue}
              className="w-full flex items-center justify-center"
            >
              <Users size={16} className="mr-2" />
              Manage Full Queue
            </Button>
          </div>
        </div>
      </div>

      {/* Quick Actions and Analytics Preview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full flex items-center justify-between p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
              <span className="font-medium text-blue-900">Add Walk-in Customer</span>
              <UserPlus className="h-5 w-5 text-blue-600" />
            </button>
            <button className="w-full flex items-center justify-between p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
              <span className="font-medium text-green-900">View Today's Schedule</span>
              <Calendar className="h-5 w-5 text-green-600" />
            </button>
            <button className="w-full flex items-center justify-between p-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors">
              <span className="font-medium text-purple-900">Generate Reports</span>
              <BarChart3 className="h-5 w-5 text-purple-600" />
            </button>
            <button className="w-full flex items-center justify-between p-3 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors">
              <span className="font-medium text-orange-900">Refresh Queue Status</span>
              <RefreshCw className="h-5 w-5 text-orange-600" />
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Weekly Performance</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Total Served</span>
              <span className="text-2xl font-bold text-blue-600">{mockStaffData.weeklyStats.totalServed}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Daily Average</span>
              <span className="text-2xl font-bold text-green-600">{mockStaffData.weeklyStats.averageDaily}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Peak Hour</span>
              <span className="font-medium text-gray-900">{mockStaffData.weeklyStats.peakHour}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Efficiency</span>
              <span className="text-2xl font-bold text-purple-600">{mockStaffData.weeklyStats.efficiency}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
        <div className="space-y-3">
          <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
            <CheckCircle className="h-5 w-5 text-green-500" />
            <div>
              <p className="text-sm font-medium">Service completed</p>
              <p className="text-xs text-gray-500">Maria Garcia - Driver's License Renewal - 2 minutes ago</p>
            </div>
          </div>
          <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
            <UserPlus className="h-5 w-5 text-blue-500" />
            <div>
              <p className="text-sm font-medium">Walk-in added to queue</p>
              <p className="text-xs text-gray-500">Robert Johnson - Tax Consultation - 5 minutes ago</p>
            </div>
          </div>
          <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
            <AlertCircle className="h-5 w-5 text-orange-500" />
            <div>
              <p className="text-sm font-medium">Appointment delayed</p>
              <p className="text-xs text-gray-500">Sarah Wilson - Business Permit - 8 minutes ago</p>
            </div>
          </div>
          <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
            <Play className="h-5 w-5 text-purple-500" />
            <div>
              <p className="text-sm font-medium">Next user called</p>
              <p className="text-xs text-gray-500">David Kim - Passport Application - 12 minutes ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};