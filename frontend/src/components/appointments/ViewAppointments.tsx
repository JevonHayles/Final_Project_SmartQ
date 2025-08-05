import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  User, 
  Filter, 
  Edit, 
  Trash2, 
  Search,
  CheckCircle,
  X,
  MapPin,
  Building2
} from 'lucide-react';
import { Button } from '../ui/Button';
import { useAppointments } from '../../hooks/useAppointments';
import { Appointment, AppointmentFilter } from '../../types/appointment';
import { RescheduleAppointment } from './RescheduleAppointment';
import { parishes, branches, Branch } from '../../data/locationData';

interface ViewAppointmentsProps {
  onNavigateToDashboard?: () => void;
}

/**
 * View appointments page component with filtering and management options
 */
export const ViewAppointments: React.FC<ViewAppointmentsProps> = ({ onNavigateToDashboard }) => {
  const { appointments: hookAppointments } = useAppointments();
  
  const [filter, setFilter] = useState<AppointmentFilter>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [sortBy, setSortBy] = useState<'date' | 'status'>('date');
  const [currentView, setCurrentView] = useState<'list' | 'reschedule'>('list');
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>(hookAppointments);
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);
  const [successMessage, setSuccessMessage] = useState<string>('');

  // Update appointments when hook data changes
  React.useEffect(() => {
    setAppointments(hookAppointments);
  }, [hookAppointments]);
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      case 'rescheduled': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredAppointments = appointments.filter(appointment => {
    const matchesFilter = filter === 'all' || 
      (filter === 'upcoming' && appointment.status === 'scheduled') ||
      (filter === 'past' && appointment.status === 'completed') ||
      (filter === 'cancelled' && appointment.status === 'cancelled');
    
    const matchesSearch = searchTerm === '' || 
      appointment.type.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesFilter && matchesSearch;
  });

  const handleReschedule = (appointmentId: string) => {
    const appointment = appointments.find(apt => apt.id === appointmentId);
    if (appointment) {
      setSelectedAppointment(appointment);
      setCurrentView('reschedule');
    }
  };

  const handleCancel = (appointmentId: string) => {
    if (confirm('Are you sure you want to cancel this appointment?')) {
      setAppointments(prev => 
        prev.map(apt => 
          apt.id === appointmentId 
            ? { ...apt, status: 'cancelled' as const }
            : apt
        )
      );
      setSuccessMessage('Appointment cancelled successfully');
      setShowSuccessModal(true);
    }
  };

  const handleRescheduleConfirm = (newDate: string, newTime: string) => {
    if (selectedAppointment) {
      setAppointments(prev =>
        prev.map(apt =>
          apt.id === selectedAppointment.id
            ? { ...apt, date: newDate, time: newTime, status: 'scheduled' as const }
            : apt
        )
      );
      setSuccessMessage('Appointment rescheduled successfully!');
      setShowSuccessModal(true);
      setCurrentView('list');
      setSelectedAppointment(null);
    }
  };

  const handleRescheduleCancel = () => {
    setCurrentView('list');
    setSelectedAppointment(null);
  };

  const handleSuccessModalClose = () => {
    setShowSuccessModal(false);
    // Small delay before navigation for better UX
    setTimeout(() => {
      if (successMessage.includes('rescheduled')) {
        // Navigate to dashboard after successful reschedule
        if (onNavigateToDashboard) {
          onNavigateToDashboard();
        }
      }
    }, 500);
  };

  const getParishName = (parishId: string): string => {
    const parish = parishes.find(p => p.id === parishId);
    return parish ? parish.name : 'Unknown Parish';
  };

  const getBranchDetails = (branchId: string): Branch | undefined => {
    return branches.find(b => b.id === branchId);
  };

  // Show reschedule view
  if (currentView === 'reschedule' && selectedAppointment) {
    return (
      <RescheduleAppointment
        appointment={selectedAppointment}
        onCancel={handleRescheduleCancel}
        onConfirm={handleRescheduleConfirm}
      />
    );
  }

  // Show main appointments list view
  return (
    <>
      <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Appointments</h1>
          <p className="text-gray-600 mt-1">Manage and track all your government office appointments</p>
        </div>
        <Button variant="primary" className="mt-4 sm:mt-0">
          <Calendar className="mr-2" size={16} />
          Book New Appointment
        </Button>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          {/* Filter Tabs */}
          <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
            {[
              { key: 'all', label: 'All' },
              { key: 'upcoming', label: 'Upcoming' },
              { key: 'past', label: 'Past' },
              { key: 'cancelled', label: 'Cancelled' }
            ].map((filterOption) => (
              <button
                key={filterOption.key}
                onClick={() => setFilter(filterOption.key as AppointmentFilter)}
                className={`
                  px-4 py-2 text-sm font-medium rounded-md transition-all
                  ${filter === filterOption.key
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                  }
                `}
              >
                {filterOption.label}
              </button>
            ))}
          </div>

          {/* Search and Sort */}
          <div className="flex space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
              <input
                type="text"
                placeholder="Search appointments..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'date' | 'status')}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="date">Sort by Date</option>
              <option value="status">Sort by Status</option>
            </select>
          </div>
        </div>
      </div>

      {/* Appointments List */}
      <div className="space-y-4">
        {filteredAppointments.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <Calendar className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No appointments found</h3>
            <p className="text-gray-600">
              {filter === 'all' 
                ? "You don't have any appointments yet." 
                : `No ${filter} appointments found.`
              }
            </p>
            <Button variant="primary" className="mt-4">
              Book Your First Appointment
            </Button>
          </div>
        ) : (
          filteredAppointments.map((appointment) => (
            <div key={appointment.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                <div className="flex-1 space-y-4">
                  {/* First Row - Date, Time, Service, Status */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="flex items-center space-x-3">
                    <Calendar className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-600">Date</p>
                      <p className="font-medium">{appointment.date}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Clock className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-600">Time</p>
                      <p className="font-medium">{appointment.time}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <User className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-600">Service</p>
                      <p className="font-medium">{appointment.type}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div>
                      <p className="text-sm text-gray-600">Status</p>
                      <span className={`
                        inline-flex px-2 py-1 text-xs font-medium rounded-full
                        ${getStatusColor(appointment.status)}
                      `}>
                        {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                      </span>
                    </div>
                  </div>
                  </div>

                  {/* Second Row - Location Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-gray-100">
                    <div className="flex items-start space-x-3">
                      <MapPin className="h-5 w-5 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-600">Location</p>
                        <p className="font-medium">{getParishName(appointment.parishId)}</p>
                        <p className="text-sm text-gray-500">{getBranchDetails(appointment.branchId)?.name}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <Building2 className="h-5 w-5 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-600">Address</p>
                        <p className="text-sm text-gray-700">{getBranchDetails(appointment.branchId)?.address}</p>
                        <p className="text-sm text-gray-500">Phone: {getBranchDetails(appointment.branchId)?.phone}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-2 mt-4 lg:mt-0">
                  {appointment.status === 'scheduled' && (
                    <>
                      <button
                        onClick={() => handleReschedule(appointment.id)}
                        className="p-2 text-gray-600 hover:text-yellow-600 hover:bg-yellow-50 rounded-md transition-colors"
                        title="Reschedule"
                      >
                        <Edit size={16} />
                      </button>
                      
                      <button
                        onClick={() => handleCancel(appointment.id)}
                        className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                        title="Cancel"
                      >
                        <Trash2 size={16} />
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Queue Information */}
              {appointment.queuePosition && appointment.status === 'scheduled' && (
                <div className="mt-4 p-3 bg-orange-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 text-orange-600 mr-2" />
                      <span className="text-sm text-orange-800">
                        Queue Position: #{appointment.queuePosition}
                      </span>
                    </div>
                    <span className="text-sm text-orange-600">
                      Est. wait: {appointment.estimatedWaitTime} min
                    </span>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Summary Stats */}
      {filteredAppointments.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Summary</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">
                {filteredAppointments.filter(a => a.status === 'scheduled').length}
              </p>
              <p className="text-sm text-gray-600">Upcoming</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">
                {filteredAppointments.filter(a => a.status === 'completed').length}
              </p>
              <p className="text-sm text-gray-600">Completed</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-red-600">
                {filteredAppointments.filter(a => a.status === 'cancelled').length}
              </p>
              <p className="text-sm text-gray-600">Cancelled</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-600">
                {filteredAppointments.length}
              </p>
              <p className="text-sm text-gray-600">Total</p>
            </div>
          </div>
        </div>
      )}
    </div>

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6 relative">
            <button
              onClick={handleSuccessModalClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X size={20} />
            </button>
            
            <div className="text-center">
              <div className="bg-green-100 rounded-full p-3 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Success!
              </h3>
              
              <p className="text-gray-600 mb-6">
                {successMessage}
              </p>
              
              <Button
                variant="primary"
                onClick={handleSuccessModalClose}
                className="w-full"
              >
                {successMessage.includes('rescheduled') ? 'Return to Dashboard' : 'OK'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};