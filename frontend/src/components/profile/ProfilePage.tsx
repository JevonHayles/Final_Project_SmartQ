import React, { useState } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  Edit3, 
  Save, 
  X,
  CheckCircle,
  Clock,
  MapPin
} from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { useAuth } from '../../hooks/useAuth';
import { useAppointments } from '../../hooks/useAppointments';
import { parishes, branches, Branch } from '../../data/locationData';

interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
}

/**
 * User profile page component for viewing and editing personal information
 */
export const ProfilePage: React.FC = () => {
  const { user } = useAuth();
  const { appointments } = useAppointments();
  
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState<boolean>(false);
  
  const [profileData, setProfileData] = useState<UserProfile>({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phone: user?.phone || '+1 (555) 123-4567',
    dateOfBirth: user?.dateOfBirth || '1985-06-15'
  });

  const [editData, setEditData] = useState<UserProfile>(profileData);

  const handleEdit = () => {
    setIsEditing(true);
    setEditData(profileData);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditData(profileData);
  };

  const handleSave = () => {
    setProfileData(editData);
    setIsEditing(false);
    setShowSuccessMessage(true);
    setTimeout(() => setShowSuccessMessage(false), 3000);
  };

  const handleInputChange = (field: keyof UserProfile, value: string) => {
    setEditData(prev => ({ ...prev, [field]: value }));
  };

  // Calculate appointment statistics
  const totalAppointments = appointments.length;
  const completedAppointments = appointments.filter(apt => apt.status === 'completed').length;
  const upcomingAppointments = appointments.filter(apt => apt.status === 'scheduled').length;
  
  // Calculate account age safely
  const accountCreationDate = new Date('2023-01-15');
  const currentDate = new Date();
  const accountAge = Math.floor((currentDate.getTime() - accountCreationDate.getTime()) / (1000 * 60 * 60 * 24));

  /**
   * Gets parish name by ID with fallback
   */
  const getParishName = (parishId: string): string => {
    const parish = parishes.find(p => p.id === parishId);
    return parish ? parish.name : 'Unknown Parish';
  };

  /**
   * Gets branch details by ID with type safety
   */
  const getBranchDetails = (branchId: string): Branch | undefined => {
    return branches.find(b => b.id === branchId);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
          <p className="text-gray-600 mt-1">Manage your personal information and account details</p>
        </div>
        {!isEditing && (
          <Button
            variant="primary"
            onClick={handleEdit}
            className="flex items-center"
          >
            <Edit3 size={16} className="mr-2" />
            Edit Profile
          </Button>
        )}
      </div>

      {/* Success Message */}
      {showSuccessMessage && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center">
            <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
            <p className="text-sm text-green-800">Profile updated successfully!</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Personal Information */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Personal Information</h2>
              {isEditing && (
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleCancel}
                    className="flex items-center"
                  >
                    <X size={14} className="mr-1" />
                    Cancel
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={handleSave}
                    className="flex items-center"
                  >
                    <Save size={14} className="mr-1" />
                    Save
                  </Button>
                </div>
              )}
            </div>

            {isEditing ? (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    id="firstName"
                    type="text"
                    label="First Name"
                    value={editData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    icon={<User size={20} />}
                    required
                  />
                  <Input
                    id="lastName"
                    type="text"
                    label="Last Name"
                    value={editData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    icon={<User size={20} />}
                    required
                  />
                </div>
                
                <Input
                  id="email"
                  type="email"
                  label="Email Address"
                  value={editData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  icon={<Mail size={20} />}
                  required
                />
                
                <Input
                  id="phone"
                  type="tel"
                  label="Phone Number"
                  value={editData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  icon={<Phone size={20} />}
                />
                
                <Input
                  id="dateOfBirth"
                  type="date"
                  label="Date of Birth"
                  value={editData.dateOfBirth}
                  onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                  icon={<Calendar size={20} />}
                />
              </div>
            ) : (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex items-center space-x-3">
                    <User className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-600">Full Name</p>
                      <p className="font-medium">{profileData.firstName} {profileData.lastName}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-600">Email Address</p>
                      <p className="font-medium">{profileData.email}</p>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-600">Phone Number</p>
                      <p className="font-medium">{profileData.phone}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Calendar className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-600">Date of Birth</p>
                      <p className="font-medium">
                        {new Date(profileData.dateOfBirth).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Account Summary */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Summary</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Member Since</span>
                <span className="font-medium">Jan 15, 2023</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Account Age</span>
                <span className="font-medium">{accountAge} days</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Account Status</span>
                <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                  Active
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Appointment Statistics</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Total Appointments</span>
                <span className="text-2xl font-bold text-blue-600">{totalAppointments}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Completed</span>
                <span className="text-2xl font-bold text-green-600">{completedAppointments}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Upcoming</span>
                <span className="text-2xl font-bold text-orange-600">{upcomingAppointments}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {appointments.slice(0, 3).map((appointment, index) => (
            <div key={appointment.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              {appointment.status === 'completed' ? (
                <CheckCircle className="h-5 w-5 text-green-500" />
              ) : appointment.status === 'scheduled' ? (
                <Clock className="h-5 w-5 text-blue-500" />
              ) : (
                <X className="h-5 w-5 text-red-500" />
              )}
              <div className="flex-1">
                <p className="text-sm font-medium">
                  {appointment.status === 'completed' ? 'Completed' : 
                   appointment.status === 'scheduled' ? 'Scheduled' : 'Cancelled'} - {appointment.type}
                </p>
                <p className="text-xs text-gray-500">{appointment.date} at {appointment.time}</p>
              </div>
              <div className="flex items-center text-xs text-gray-500">
                <MapPin className="h-3 w-3 mr-1" />
                <span>{getParishName(appointment.parishId)}</span>
              </div>
            </div>
          ))}
          {appointments.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <p>No recent activity</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};