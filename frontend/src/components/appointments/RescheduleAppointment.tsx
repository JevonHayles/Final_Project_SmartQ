import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Clock, 
  ArrowLeft, 
  CheckCircle,
  X,
  Loader,
  AlertCircle
} from 'lucide-react';
import { Button } from '../ui/Button';
import { Appointment } from '../../types/appointment';
import { generateTimeSlots, TimeSlot } from '../../data/locationData';

interface RescheduleAppointmentProps {
  appointment: Appointment;
  onCancel: () => void;
  onConfirm: (newDate: string, newTime: string) => void;
}

/**
 * Reschedule appointment component allowing users to select new date and time
 */
export const RescheduleAppointment: React.FC<RescheduleAppointmentProps> = ({
  appointment,
  onCancel,
  onConfirm
}) => {
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [availableTimeSlots, setAvailableTimeSlots] = useState<TimeSlot[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showConfirmationModal, setShowConfirmationModal] = useState<boolean>(false);

  // Load time slots when date is selected
  useEffect(() => {
    if (selectedDate) {
      setIsLoading(true);
      // Simulate API call delay
      setTimeout(() => {
        const slots = generateTimeSlots(selectedDate);
        setAvailableTimeSlots(slots);
        setIsLoading(false);
      }, 500);
      
      // Reset time slot selection when date changes
      setSelectedTime('');
    } else {
      setAvailableTimeSlots([]);
    }
  }, [selectedDate]);

  const handleDateChange = (date: string) => {
    setSelectedDate(date);
  };

  const handleTimeChange = (time: string) => {
    setSelectedTime(time);
  };

  const handleConfirmReschedule = () => {
    if (selectedDate && selectedTime) {
      setShowConfirmationModal(true);
    }
  };

  const handleModalConfirm = () => {
    onConfirm(selectedDate, selectedTime);
    setShowConfirmationModal(false);
  };

  const handleModalClose = () => {
    setShowConfirmationModal(false);
  };

  const isFormValid = selectedDate !== '' && selectedTime !== '';

  // Get minimum date (tomorrow)
  const getMinDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  return (
    <>
      <div className="p-6 max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <button
              onClick={onCancel}
              className="flex items-center text-gray-600 hover:text-gray-900 transition-colors mr-4"
            >
              <ArrowLeft size={20} className="mr-2" />
              Back to Appointments
            </button>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Reschedule Appointment</h1>
          <p className="text-gray-600">Select a new date and time for your appointment</p>
        </div>

        {/* Current Appointment Details */}
        <div className="bg-blue-50 rounded-lg p-6 mb-8">
          <h2 className="text-lg font-semibold text-blue-900 mb-4">Current Appointment Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center space-x-3">
              <Calendar className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-sm text-blue-700">Current Date</p>
                <p className="font-medium text-blue-900">{appointment.date}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Clock className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-sm text-blue-700">Current Time</p>
                <p className="font-medium text-blue-900">{appointment.time}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <CheckCircle className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-sm text-blue-700">Service</p>
                <p className="font-medium text-blue-900">{appointment.type}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Reschedule Form */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Select New Date & Time</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Date Selection */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  New Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => handleDateChange(e.target.value)}
                  min={getMinDate()}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              {selectedDate && (
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="text-sm text-green-800">
                    <strong>Selected Date:</strong> {new Date(selectedDate).toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                </div>
              )}
            </div>
            
            {/* Time Selection */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Available Time Slots <span className="text-red-500">*</span>
                </label>
                
                {!selectedDate ? (
                  <div className="text-center py-8 text-gray-500 border-2 border-dashed border-gray-200 rounded-lg">
                    <Clock className="mx-auto h-8 w-8 mb-2" />
                    <p>Please select a date first</p>
                  </div>
                ) : isLoading ? (
                  <div className="text-center py-8 border-2 border-dashed border-gray-200 rounded-lg">
                    <Loader className="animate-spin h-8 w-8 mx-auto mb-2 text-blue-600" />
                    <p className="text-gray-500">Loading available time slots...</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto border border-gray-200 rounded-lg p-3">
                    {availableTimeSlots.map((slot) => (
                      <button
                        key={slot.id}
                        onClick={() => slot.isAvailable && handleTimeChange(slot.time)}
                        disabled={!slot.isAvailable}
                        className={`
                          p-3 text-sm border rounded-md transition-all
                          ${!slot.isAvailable
                            ? 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed'
                            : selectedTime === slot.time
                              ? 'border-blue-500 bg-blue-50 text-blue-700'
                              : 'border-gray-300 hover:border-gray-400 hover:bg-gray-50'
                          }
                        `}
                      >
                        {slot.time}
                        {!slot.isAvailable && (
                          <span className="block text-xs mt-1">Unavailable</span>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              
              {selectedTime && (
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="text-sm text-green-800">
                    <strong>Selected Time:</strong> {selectedTime}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Change Summary */}
          {isFormValid && (
            <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <h3 className="font-medium text-yellow-900 mb-2 flex items-center">
                <AlertCircle className="mr-2" size={16} />
                Appointment Change Summary
              </h3>
              <div className="text-sm text-yellow-800 space-y-1">
                <p><strong>From:</strong> {appointment.date} at {appointment.time}</p>
                <p><strong>To:</strong> {new Date(selectedDate).toLocaleDateString()} at {selectedTime}</p>
                <p className="mt-2 text-xs">
                  Note: Your original appointment will be cancelled and replaced with the new date and time.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-end">
          <Button
            variant="outline"
            onClick={onCancel}
            className="flex items-center justify-center"
          >
            Cancel
          </Button>
          
          <Button
            variant="primary"
            onClick={handleConfirmReschedule}
            disabled={!isFormValid}
            className="flex items-center justify-center"
          >
            <CheckCircle size={16} className="mr-2" />
            Confirm Reschedule
          </Button>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirmationModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6 relative">
            <button
              onClick={handleModalClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X size={20} />
            </button>
            
            <div className="text-center">
              <div className="bg-green-100 rounded-full p-3 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Confirm Reschedule?
              </h3>
              
              <p className="text-gray-600 mb-6">
                Are you sure you want to reschedule your appointment to the new date and time?
              </p>
              
              <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
                <p className="text-sm text-gray-700 mb-2">
                  <strong>Service:</strong> {appointment.type}
                </p>
                <p className="text-sm text-gray-700 mb-2">
                  <strong>New Date:</strong> {new Date(selectedDate).toLocaleDateString()}
                </p>
                <p className="text-sm text-gray-700">
                  <strong>New Time:</strong> {selectedTime}
                </p>
              </div>
              
              <div className="flex space-x-3">
                <Button
                  variant="outline"
                  onClick={handleModalClose}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  variant="primary"
                  onClick={handleModalConfirm}
                  className="flex-1"
                >
                  Confirm Reschedule
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};