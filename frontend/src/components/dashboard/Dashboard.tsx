import React from 'react';
import { 
  Calendar, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  TrendingUp,
  Users,
  MapPin,
  Building2,
  Plus
} from 'lucide-react';
import { Button } from '../ui/Button';
import { useAuth } from '../../hooks/useAuth';
import { useAppointments } from '../../hooks/useAppointments';
import { parishes, branches } from '../../data/locationData';

interface DashboardProps {
  onNavigateToBooking?: () => void;
  onNavigateToQueue?: () => void;
  onNavigateToAppointments?: () => void;
}

/**
 * User dashboard component showing overview and quick stats
 */
export const Dashboard: React.FC<DashboardProps> = ({ 
  onNavigateToBooking,
  onNavigateToQueue,
  onNavigateToAppointments
}) => {
  const { user } = useAuth();
  const { appointments, isLoading } = useAppointments();
  
  const upcomingAppointments = appointments.filter(
    apt => apt.status === 'scheduled'
  );

  const completedAppointments = appointments.filter(
    apt => apt.status === 'completed'
  );

  const nextAppointment = upcomingAppointments[0];

  const getParishName = (parishId: string): string => {
    const parish = parishes.find(p => p.id === parishId);
    return parish ? parish.name : 'Unknown Parish';
  };

  const getBranchDetails = (branchId: string): Branch | undefined => {
    return branches.find(b => b.id === branchId);
  };

  if (isLoading) {
    return (
      <div className="p-6 flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">
          Welcome back, {user?.firstName || 'User'}!
        </h1>
        <p className="text-blue-100">
          Manage your government office appointments and track your queue status
        </p>
      </div>

      {/* Quick Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Upcoming</p>
              <p className="text-2xl font-bold text-gray-900">
                {upcomingAppointments.length}
              </p>
            </div>
            <Calendar className="h-8 w-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Completed</p>
              <p className="text-2xl font-bold text-gray-900">
                {completedAppointments.length}
              </p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-orange-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Queue Position</p>
              <p className="text-2xl font-bold text-gray-900">
                {nextAppointment?.queuePosition ? `#${nextAppointment.queuePosition}` : 'N/A'}
              </p>
            </div>
            <Users className="h-8 w-8 text-orange-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Wait Time</p>
              <p className="text-2xl font-bold text-gray-900">
                {nextAppointment?.estimatedWaitTime ? `${nextAppointment.estimatedWaitTime} min` : 'N/A'}
              </p>
            </div>
            <Clock className="h-8 w-8 text-purple-500" />
          </div>
        </div>
      </div>

      {/* Next Appointment Card */}
      {nextAppointment ? (
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Next Appointment</h2>
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
              Scheduled
            </span>
          </div>
          
          <div className="space-y-4">
            {/* First Row - Date, Time, Service */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center space-x-3">
                <Calendar className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">Date</p>
                  <p className="font-medium">{nextAppointment.date}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">Time</p>
                  <p className="font-medium">{nextAppointment.time}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Users className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">Service</p>
                  <p className="font-medium">{nextAppointment.type}</p>
                </div>
              </div>
            </div>

            {/* Second Row - Location Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-gray-100">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-600">Location</p>
                  <p className="font-medium">{getParishName(nextAppointment.parishId)}</p>
                  <p className="text-sm text-gray-500">{getBranchDetails(nextAppointment.branchId)?.name}</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Building2 className="h-5 w-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-600">Address</p>
                  <p className="text-sm text-gray-700">{getBranchDetails(nextAppointment.branchId)?.address}</p>
                  <p className="text-sm text-gray-500">Phone: {getBranchDetails(nextAppointment.branchId)?.phone}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Queue Information */}
          {nextAppointment.queuePosition && (
            <div className="mt-4 p-3 bg-orange-50 rounded-lg">
              <div className="flex items-center">
                <AlertCircle className="h-5 w-5 text-orange-600 mr-2" />
                <p className="text-sm text-orange-800">
                  You are #{nextAppointment.queuePosition} in queue. 
                  Estimated wait time: {nextAppointment.estimatedWaitTime} minutes
                </p>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="text-center">
            <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No Appointments Yet</h3>
            <p className="text-gray-600 mb-4">Get started by booking your first appointment</p>
            <Button 
              onClick={onNavigateToBooking}
              className="flex items-center mx-auto"
            >
              <Plus className="mr-2" size={16} />
              Book Your First Appointment
            </Button>
          </div>
        </div>
      )}

      {/* Quick Actions and Recent Activity */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button 
              onClick={onNavigateToBooking}
              className="w-full flex items-center justify-between p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
            >
              <span className="font-medium text-blue-900">Book New Appointment</span>
              <Calendar className="h-5 w-5 text-blue-600" />
            </button>
            <button 
              onClick={onNavigateToQueue}
              className="w-full flex items-center justify-between p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
            >
              <span className="font-medium text-green-900">View Queue Status</span>
              <Clock className="h-5 w-5 text-green-600" />
            </button>
            <button 
              onClick={onNavigateToAppointments}
              className="w-full flex items-center justify-between p-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors"
            >
              <span className="font-medium text-purple-900">My Appointments</span>
              <TrendingUp className="h-5 w-5 text-purple-600" />
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {completedAppointments.length > 0 && (
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <div>
                  <p className="text-sm font-medium">Service completed</p>
                  <p className="text-xs text-gray-500">{completedAppointments[0].type} - {completedAppointments[0].date}</p>
                </div>
              </div>
            )}
            {upcomingAppointments.length > 0 && (
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <Calendar className="h-5 w-5 text-blue-500" />
                <div>
                  <p className="text-sm font-medium">Appointment scheduled</p>
                  <p className="text-xs text-gray-500">{upcomingAppointments[0].type} - {upcomingAppointments[0].date}</p>
                </div>
              </div>
            )}
            {nextAppointment && (
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <AlertCircle className="h-5 w-5 text-orange-500" />
                <div>
                  <p className="text-sm font-medium">Reminder</p>
                  <p className="text-xs text-gray-500">Upcoming appointment - {nextAppointment.date}</p>
                </div>
              </div>
            )}
            {appointments.length === 0 && (
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <AlertCircle className="h-5 w-5 text-gray-500" />
                <div>
                  <p className="text-sm font-medium">No recent activity</p>
                  <p className="text-xs text-gray-500">Book your first appointment to get started</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      {appointments.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Appointment Summary</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">
                {upcomingAppointments.length}
              </p>
              <p className="text-sm text-gray-600">Upcoming</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">
                {completedAppointments.length}
              </p>
              <p className="text-sm text-gray-600">Completed</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-red-600">
                {appointments.filter(a => a.status === 'cancelled').length}
              </p>
              <p className="text-sm text-gray-600">Cancelled</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-600">
                {appointments.length}
              </p>
              <p className="text-sm text-gray-600">Total</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};