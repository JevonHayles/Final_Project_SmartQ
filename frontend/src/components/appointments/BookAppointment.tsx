import React, { useState, useEffect } from 'react';
import { 
  MapPin, 
  Calendar, 
  Clock, 
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  X,
  Loader
} from 'lucide-react';
import { Button } from '../ui/Button';
import { parishes, branches, services, generateTimeSlots, Parish, Branch, Service, TimeSlot } from '../../data/locationData';
import { useAppointments } from '../../hooks/useAppointments';

interface BookingData {
  parishId: string;
  branchId: string;
  serviceId: string;
  date: string;
  timeSlot: string;
}

interface BookAppointmentProps {
  onNavigateToDashboard?: () => void;
}

/**
 * 4-Step appointment booking component with location, service, date/time, and confirmation
 */
export const BookAppointment: React.FC<BookAppointmentProps> = ({ onNavigateToDashboard }) => {
  const { bookAppointment } = useAppointments();
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showConfirmationModal, setShowConfirmationModal] = useState<boolean>(false);
  
  const [bookingData, setBookingData] = useState<BookingData>({
    parishId: '',
    branchId: '',
    serviceId: '',
    date: '',
    timeSlot: ''
  });

  const [availableBranches, setAvailableBranches] = useState<Branch[]>([]);
  const [availableTimeSlots, setAvailableTimeSlots] = useState<TimeSlot[]>([]);

  // Load branches when parish is selected
  useEffect(() => {
    if (bookingData.parishId) {
      setIsLoading(true);
      // Simulate API call delay
      setTimeout(() => {
        const filteredBranches = branches.filter(branch => branch.parishId === bookingData.parishId);
        setAvailableBranches(filteredBranches);
        setIsLoading(false);
      }, 500);
      
      // Reset branch selection when parish changes
      setBookingData(prev => ({ ...prev, branchId: '' }));
    } else {
      setAvailableBranches([]);
    }
  }, [bookingData.parishId]);

  // Load time slots when date is selected
  useEffect(() => {
    if (bookingData.date) {
      setIsLoading(true);
      // Simulate API call delay
      setTimeout(() => {
        const slots = generateTimeSlots(bookingData.date);
        setAvailableTimeSlots(slots);
        setIsLoading(false);
      }, 500);
      
      // Reset time slot selection when date changes
      setBookingData(prev => ({ ...prev, timeSlot: '' }));
    } else {
      setAvailableTimeSlots([]);
    }
  }, [bookingData.date]);

  const handleInputChange = (field: keyof BookingData, value: string) => {
    setBookingData(prev => ({ ...prev, [field]: value }));
  };

  const isStepValid = (step: number): boolean => {
    switch (step) {
      case 1: return bookingData.parishId !== '' && bookingData.branchId !== '';
      case 2: return bookingData.serviceId !== '';
      case 3: return bookingData.date !== '' && bookingData.timeSlot !== '';
      case 4: return true;
      default: return false;
    }
  };

  const handleNext = () => {
    if (isStepValid(currentStep) && currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleConfirmAppointment = () => {
    handleBookAppointment();
  };

  const handleBookAppointment = async () => {
    setIsLoading(true);
    
    try {
      console.log('🎯 Submitting appointment booking:', bookingData);
      
      const appointmentData = {
        parishId: bookingData.parishId,
        branchId: bookingData.branchId,
        serviceId: bookingData.serviceId,
        date: bookingData.date,
        time: bookingData.timeSlot,
        notes: `Appointment booked through SmartQ system`
      };
      
      const result = await bookAppointment(appointmentData);
      
      if (result) {
        console.log('✅ Appointment booking successful!');
        setShowConfirmationModal(true);
      } else {
        console.error('❌ Appointment booking failed');
        alert('Failed to book appointment. Please try again.');
      }
    } catch (error) {
      console.error('🚨 Error during appointment booking:', error);
      alert('An error occurred while booking your appointment. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleModalClose = () => {
    setShowConfirmationModal(false);
    // Small delay before navigation for better UX
    setTimeout(() => {
      if (onNavigateToDashboard) {
        onNavigateToDashboard();
      }
    }, 500);
  };

  const getSelectedParish = (): Parish | undefined => {
    return parishes.find(p => p.id === bookingData.parishId);
  };

  const getSelectedBranch = (): Branch | undefined => {
    return branches.find(b => b.id === bookingData.branchId);
  };

  const getSelectedService = (): Service | undefined => {
    return services.find(s => s.id === bookingData.serviceId);
  };

  const getSelectedTimeSlot = (): TimeSlot | undefined => {
    return availableTimeSlots.find(t => t.time === bookingData.timeSlot);
  };

  const stepTitles = [
    'Select Location',
    'Choose Service',
    'Pick Date & Time',
    'Confirm Appointment'
  ];

  return (
    <>
      <div className="p-6 max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Book New Appointment</h1>
          <p className="text-gray-600">Schedule your government office appointment in 4 simple steps</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`
                  flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all
                  ${currentStep >= step 
                    ? 'bg-blue-600 border-blue-600 text-white' 
                    : 'border-gray-300 text-gray-400'
                  }
                `}>
                  {isStepValid(step) && currentStep > step ? (
                    <CheckCircle size={20} />
                  ) : (
                    step
                  )}
                </div>
                {step < 4 && (
                  <div className={`
                    w-24 h-1 mx-2 transition-all
                    ${currentStep > step ? 'bg-blue-600' : 'bg-gray-300'}
                  `} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-sm">
            {stepTitles.map((title, index) => (
              <span 
                key={index}
                className={currentStep >= index + 1 ? 'text-blue-600 font-medium' : 'text-gray-500'}
              >
                {title}
              </span>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6 min-h-[400px]">
          {/* Step 1: Location Selection */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                <MapPin className="mr-2" />
                Select Location
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Parish Selection */}
                <div className="space-y-3">
                  <label className="block text-sm font-medium text-gray-700">
                    Select Parish <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={bookingData.parishId}
                    onChange={(e) => handleInputChange('parishId', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Choose a parish...</option>
                    {parishes.map((parish) => (
                      <option key={parish.id} value={parish.id}>
                        {parish.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Branch Selection */}
                <div className="space-y-3">
                  <label className="block text-sm font-medium text-gray-700">
                    Select Branch <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      value={bookingData.branchId}
                      onChange={(e) => handleInputChange('branchId', e.target.value)}
                      disabled={!bookingData.parishId || isLoading}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
                    >
                      <option value="">
                        {!bookingData.parishId 
                          ? 'Select parish first...' 
                          : isLoading 
                            ? 'Loading branches...' 
                            : 'Choose a branch...'
                        }
                      </option>
                      {availableBranches.map((branch) => (
                        <option key={branch.id} value={branch.id}>
                          {branch.name}
                        </option>
                      ))}
                    </select>
                    {isLoading && (
                      <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                        <Loader className="animate-spin h-4 w-4 text-gray-400" />
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Selected Branch Details */}
              {bookingData.branchId && getSelectedBranch() && (
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <h3 className="font-medium text-blue-900 mb-2">Selected Branch Details</h3>
                  <div className="text-sm text-blue-800">
                    <p><strong>{getSelectedBranch()?.name}</strong></p>
                    <p>{getSelectedBranch()?.address}</p>
                    <p>Phone: {getSelectedBranch()?.phone}</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 2: Service Selection */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                <CheckCircle className="mr-2" />
                Choose Service
              </h2>
              
              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-700">
                  Select Service <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-80 overflow-y-auto">
                  {services.map((service) => (
                    <label
                      key={service.id}
                      className={`
                        relative flex items-start p-4 border-2 rounded-lg cursor-pointer transition-all hover:shadow-md
                        ${bookingData.serviceId === service.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                        }
                      `}
                    >
                      <input
                        type="radio"
                        name="service"
                        value={service.id}
                        checked={bookingData.serviceId === service.id}
                        onChange={(e) => handleInputChange('serviceId', e.target.value)}
                        className="sr-only"
                      />
                      <div className={`
                        flex items-center justify-center w-5 h-5 border-2 rounded-full mr-3 mt-0.5
                        ${bookingData.serviceId === service.id
                          ? 'border-blue-600 bg-blue-600'
                          : 'border-gray-300'
                        }
                      `}>
                        {bookingData.serviceId === service.id && (
                          <div className="w-2 h-2 bg-white rounded-full" />
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">{service.name}</h3>
                        <p className="text-sm text-gray-600 mt-1">{service.description}</p>
                        <p className="text-xs text-gray-500 mt-2">Duration: {service.duration} minutes</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Selected Service Summary */}
              {bookingData.serviceId && getSelectedService() && (
                <div className="mt-6 p-4 bg-green-50 rounded-lg">
                  <h3 className="font-medium text-green-900 mb-2">Selected Service</h3>
                  <div className="text-sm text-green-800">
                    <p><strong>{getSelectedService()?.name}</strong></p>
                    <p>{getSelectedService()?.description}</p>
                    <p>Duration: {getSelectedService()?.duration} minutes</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 3: Date and Time Selection */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                <Calendar className="mr-2" />
                Pick Date & Time
              </h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Date Selection */}
                <div className="space-y-3">
                  <label className="block text-sm font-medium text-gray-700">
                    Select Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={bookingData.date}
                    onChange={(e) => handleInputChange('date', e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                
                {/* Time Selection */}
                <div className="space-y-3">
                  <label className="block text-sm font-medium text-gray-700">
                    Available Time Slots <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    {!bookingData.date ? (
                      <div className="text-center py-8 text-gray-500">
                        <Clock className="mx-auto h-8 w-8 mb-2" />
                        <p>Please select a date first</p>
                      </div>
                    ) : isLoading ? (
                      <div className="text-center py-8">
                        <Loader className="animate-spin h-8 w-8 mx-auto mb-2 text-blue-600" />
                        <p className="text-gray-500">Loading available time slots...</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto">
                        {availableTimeSlots.map((slot) => (
                          <button
                            key={slot.id}
                            onClick={() => slot.isAvailable && handleInputChange('timeSlot', slot.time)}
                            disabled={!slot.isAvailable}
                            className={`
                              p-3 text-sm border rounded-md transition-all
                              ${!slot.isAvailable
                                ? 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed'
                                : bookingData.timeSlot === slot.time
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
                </div>
              </div>

              {/* Selected Date & Time Summary */}
              {bookingData.date && bookingData.timeSlot && (
                <div className="mt-6 p-4 bg-purple-50 rounded-lg">
                  <h3 className="font-medium text-purple-900 mb-2">Selected Date & Time</h3>
                  <div className="text-sm text-purple-800">
                    <p><strong>Date:</strong> {new Date(bookingData.date).toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}</p>
                    <p><strong>Time:</strong> {bookingData.timeSlot}</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 4: Confirmation */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                <CheckCircle className="mr-2" />
                Confirm Appointment
              </h2>
              
              <div className="bg-gray-50 rounded-lg p-6 space-y-6">
                {/* Location Details */}
                <div>
                  <h3 className="font-medium text-gray-900 mb-3 flex items-center">
                    <MapPin className="mr-2 h-5 w-5" />
                    Location
                  </h3>
                  <div className="ml-7 space-y-1 text-sm text-gray-700">
                    <p><strong>Parish:</strong> {getSelectedParish()?.name}</p>
                    <p><strong>Branch:</strong> {getSelectedBranch()?.name}</p>
                    <p><strong>Address:</strong> {getSelectedBranch()?.address}</p>
                    <p><strong>Phone:</strong> {getSelectedBranch()?.phone}</p>
                  </div>
                </div>

                {/* Service Details */}
                <div>
                  <h3 className="font-medium text-gray-900 mb-3 flex items-center">
                    <CheckCircle className="mr-2 h-5 w-5" />
                    Service
                  </h3>
                  <div className="ml-7 space-y-1 text-sm text-gray-700">
                    <p><strong>Service:</strong> {getSelectedService()?.name}</p>
                    <p><strong>Description:</strong> {getSelectedService()?.description}</p>
                    <p><strong>Duration:</strong> {getSelectedService()?.duration} minutes</p>
                  </div>
                </div>

                {/* Date & Time Details */}
                <div>
                  <h3 className="font-medium text-gray-900 mb-3 flex items-center">
                    <Calendar className="mr-2 h-5 w-5" />
                    Date & Time
                  </h3>
                  <div className="ml-7 space-y-1 text-sm text-gray-700">
                    <p><strong>Date:</strong> {new Date(bookingData.date).toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}</p>
                    <p><strong>Time:</strong> {bookingData.timeSlot}</p>
                  </div>
                </div>
              </div>

              {/* Important Notes */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <h4 className="font-medium text-yellow-900 mb-2">Important Notes:</h4>
                <ul className="text-sm text-yellow-800 space-y-1">
                  <li>• Please arrive 15 minutes before your scheduled appointment time</li>
                  <li>• Bring a valid government-issued photo ID</li>
                  <li>• Bring any required documents for your service</li>
                  <li>• Appointments can be rescheduled up to 24 hours in advance</li>
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 1}
            className="flex items-center"
          >
            <ArrowLeft size={16} className="mr-2" />
            Previous
          </Button>
          
          {currentStep < 4 ? (
            <Button
              variant="primary"
              onClick={handleNext}
              disabled={!isStepValid(currentStep)}
              className="flex items-center"
            >
              Next
              <ArrowRight size={16} className="ml-2" />
            </Button>
          ) : (
            <Button
              variant="primary"
              onClick={handleConfirmAppointment}
              isLoading={isLoading}
              className="flex items-center"
              disabled={isLoading}
            >
              {isLoading ? 'Booking...' : 'Confirm Appointment'}
              <CheckCircle size={16} className="ml-2" />
            </Button>
          )}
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
                Appointment Confirmed!
              </h3>
              
              <p className="text-gray-600 mb-6">
                Your appointment has been successfully booked. You will receive a confirmation email shortly.
              </p>
              
              <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
                <p className="text-sm text-gray-700">
                  <strong>Reference Number:</strong> APT-{Date.now().toString().slice(-6)}
                </p>
                <p className="text-sm text-gray-700">
                  <strong>Date:</strong> {new Date(bookingData.date).toLocaleDateString()}
                </p>
                <p className="text-sm text-gray-700">
                  <strong>Time:</strong> {bookingData.timeSlot}
                </p>
              </div>
              
              <Button
                variant="primary"
                onClick={handleModalClose}
                className="w-full"
              >
                Return to Homepage
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};