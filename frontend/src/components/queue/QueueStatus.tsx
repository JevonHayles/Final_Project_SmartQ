import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  Users, 
  AlertCircle, 
  CheckCircle, 
  RefreshCw,
  Calendar,
  MapPin,
  User,
  Building2
} from 'lucide-react';
import { Button } from '../ui/Button';
import { useAppointments } from '../../hooks/useAppointments';
import { useAuth } from '../../hooks/useAuth';
import { parishes, branches, Branch } from '../../data/locationData';

/**
 * Real-time queue status component showing current position and wait times
 */
export const QueueStatus: React.FC = () => {
  const { appointments } = useAppointments();
  const { user } = useAuth();
  
  // Get the next scheduled appointment from mock data
  const nextAppointment = appointments.find(apt => apt.status === 'scheduled');
  
  const [queueData, setQueueData] = useState({
    currentPosition: nextAppointment?.queuePosition || 0,
    totalInQueue: 12,
    estimatedWaitTime: nextAppointment?.estimatedWaitTime || 0,
    nextAppointmentTime: nextAppointment?.time || 'No appointment',
    isActive: !!nextAppointment,
    lastUpdated: new Date()
  });

  const [isRefreshing, setIsRefreshing] = useState(false);

  // Simulate real-time updates
  useEffect(() => {
    if (!queueData.isActive) return;

    const interval = setInterval(() => {
      setQueueData(prev => ({
        ...prev,
        lastUpdated: new Date(),
        // Simulate queue movement
        currentPosition: Math.max(1, prev.currentPosition - Math.floor(Math.random() * 2)),
        estimatedWaitTime: Math.max(5, prev.estimatedWaitTime - Math.floor(Math.random() * 3))
      }));
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, [queueData.isActive]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setQueueData(prev => ({
      ...prev,
      lastUpdated: new Date()
    }));
    setIsRefreshing(false);
  };

  const getPositionColor = (position: number) => {
    if (position <= 2) return 'text-green-600';
    if (position <= 5) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getWaitTimeColor = (minutes: number) => {
    if (minutes <= 10) return 'text-green-600';
    if (minutes <= 30) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getParishName = (parishId: string): string => {
    const parish = parishes.find(p => p.id === parishId);
    return parish ? parish.name : 'Unknown Parish';
  };

  const getBranchDetails = (branchId: string): Branch | undefined => {
    return branches.find(b => b.id === branchId);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Queue Status</h1>
          <p className="text-gray-600 mt-1">Real-time updates on your appointment queue</p>
        </div>
        <Button
          variant="outline"
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="flex items-center"
        >
          <RefreshCw className={`mr-2 ${isRefreshing ? 'animate-spin' : ''}`} size={16} />
          Refresh
        </Button>
      </div>

      {/* Active Queue Status */}
      {queueData.isActive && nextAppointment ? (
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">You're in the Queue!</h2>
            <div className="flex items-center text-blue-100">
              <Clock size={16} className="mr-1" />
              <span className="text-sm">
                Updated {queueData.lastUpdated.toLocaleTimeString()}
              </span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">#{queueData.currentPosition}</div>
              <p className="text-blue-100">Your Position</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">{queueData.estimatedWaitTime}</div>
              <p className="text-blue-100">Minutes Wait</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">{queueData.totalInQueue}</div>
              <p className="text-blue-100">Total in Queue</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-gray-100 rounded-lg p-6 text-center">
          <AlertCircle className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">No Active Queue</h2>
          <p className="text-gray-600">You don't have any appointments in the queue today.</p>
        </div>
      )}

      {/* Current Appointment Details */}
      {nextAppointment && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Calendar className="mr-2" />
              Next Appointment
            </h3>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
              </div>
              
              <div className="flex items-center space-x-3">
                <User className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">Service</p>
                  <p className="font-medium">{nextAppointment.type}</p>
                </div>
              </div>
              
              <div className="pt-3 border-t border-gray-100">
                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-600">Location</p>
                    <p className="font-medium">{getParishName(nextAppointment.parishId)}</p>
                    <p className="text-sm text-gray-500">{getBranchDetails(nextAppointment.branchId)?.name}</p>
                  </div>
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

          {/* Queue Statistics */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Users className="mr-2" />
              Queue Statistics
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Your Position</span>
                <span className={`text-2xl font-bold ${getPositionColor(queueData.currentPosition)}`}>
                  #{queueData.currentPosition}
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Estimated Wait</span>
                <span className={`text-2xl font-bold ${getWaitTimeColor(queueData.estimatedWaitTime)}`}>
                  {queueData.estimatedWaitTime}m
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-gray-600">People Ahead</span>
                <span className="text-2xl font-bold text-gray-900">
                  {Math.max(0, queueData.currentPosition - 1)}
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Total in Queue</span>
                <span className="text-2xl font-bold text-gray-900">
                  {queueData.totalInQueue}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Progress Visualization */}
      {queueData.isActive && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Queue Progress</h3>
          
          <div className="relative">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Position in Queue</span>
              <span className="text-sm font-medium">
                {queueData.currentPosition} of {queueData.totalInQueue}
              </span>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-500"
                style={{ 
                  width: `${((queueData.totalInQueue - queueData.currentPosition + 1) / queueData.totalInQueue) * 100}%` 
                }}
              />
            </div>
            
            <div className="flex justify-between mt-2 text-xs text-gray-500">
              <span>Start</span>
              <span>Your Turn</span>
            </div>
          </div>
        </div>
      )}

      {/* Status Updates */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Updates</h3>
        
        <div className="space-y-3">
          {queueData.isActive ? (
            <>
              <div className="flex items-center p-3 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                <div>
                  <p className="text-sm font-medium text-green-900">Queue position updated</p>
                  <p className="text-xs text-green-700">You moved up 1 position - 2 minutes ago</p>
                </div>
              </div>
              
              <div className="flex items-center p-3 bg-blue-50 rounded-lg">
                <AlertCircle className="h-5 w-5 text-blue-600 mr-3" />
                <div>
                  <p className="text-sm font-medium text-blue-900">Appointment confirmed</p>
                  <p className="text-xs text-blue-700">Your {nextAppointment?.time} appointment is confirmed - 15 minutes ago</p>
                </div>
              </div>
              
              <div className="flex items-center p-3 bg-yellow-50 rounded-lg">
                <Clock className="h-5 w-5 text-yellow-600 mr-3" />
                <div>
                  <p className="text-sm font-medium text-yellow-900">Wait time updated</p>
                  <p className="text-xs text-yellow-700">Estimated wait time reduced to {queueData.estimatedWaitTime} minutes - 30 minutes ago</p>
                </div>
              </div>
            </>
          ) : (
            <div className="flex items-center p-3 bg-gray-50 rounded-lg">
              <AlertCircle className="h-5 w-5 text-gray-600 mr-3" />
              <div>
                <p className="text-sm font-medium text-gray-900">No recent updates</p>
                <p className="text-xs text-gray-700">You don't have any active appointments in the queue</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Important Information */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <AlertCircle className="mr-2" />
          Important Information
        </h3>
        
        <div className="space-y-3">
          <div className="p-3 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Arrival Time:</strong> Please arrive 15 minutes before your scheduled appointment time and 
              check in at the reception desk with a valid government-issued photo ID.
            </p>
          </div>
          
          <div className="p-3 bg-yellow-50 rounded-lg">
            <p className="text-sm text-yellow-800">
              <strong>Required Documents:</strong> Bring all necessary documents related to your service. 
              Contact the office if you're unsure what documents are needed.
            </p>
          </div>
          
          <div className="p-3 bg-green-50 rounded-lg">
            <p className="text-sm text-green-800">
              <strong>Queue Updates:</strong> Your position and wait time are updated automatically. 
              You'll receive notifications if there are any significant changes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};