import React, { useState } from 'react';
import { 
  Bell, 
  Moon, 
  Sun, 
  Type, 
  Globe, 
  Shield, 
  Lock, 
  Smartphone,
  Mail,
  Clock,
  CheckCircle,
  Save,
  X
} from 'lucide-react';
import { Button } from '../ui/Button';

interface NotificationSettings {
  emailNotifications: boolean;
  smsReminders: boolean;
  queueUpdates: boolean;
  appointmentConfirmations: boolean;
  reminderTiming: string;
}

interface DisplaySettings {
  theme: 'light' | 'dark';
  fontSize: 'small' | 'medium' | 'large';
  language: string;
}

interface AppointmentPreferences {
  defaultParish: string;
  preferredTimes: string[];
  reminderMinutes: number;
}

// Theme utility functions
/**
 * Applies the selected theme to the document root
 * @param theme - Theme to apply ('light' or 'dark')
 */
const applyTheme = (theme: 'light' | 'dark') => {
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  localStorage.setItem('theme', theme);
};

/**
 * Gets the initial theme from localStorage or system preference
 * @returns Initial theme to use
 */
const getInitialTheme = (): 'light' | 'dark' => {
  const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
  if (savedTheme) {
    return savedTheme;
  }
  // Check system preference
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
};

/**
 * Settings page component for managing user preferences and account settings
 */
export const SettingsPage: React.FC = () => {
  const [showSuccessMessage, setShowSuccessMessage] = useState<boolean>(false);
  
  const [notifications, setNotifications] = useState<NotificationSettings>({
    emailNotifications: true,
    smsReminders: true,
    queueUpdates: true,
    appointmentConfirmations: true,
    reminderTiming: '24hours'
  });

  const [display, setDisplay] = useState<DisplaySettings>({
    theme: getInitialTheme(),
    fontSize: 'medium',
    language: 'en'
  });

  const [preferences, setPreferences] = useState<AppointmentPreferences>({
    defaultParish: '1',
    preferredTimes: ['morning'],
    reminderMinutes: 60
  });

  // Apply theme on component mount
  React.useEffect(() => {
    applyTheme(display.theme);
  }, [display.theme]);
  const handleNotificationChange = (key: keyof NotificationSettings, value: boolean | string) => {
    setNotifications(prev => ({ ...prev, [key]: value }));
  };

  const handleDisplayChange = (key: keyof DisplaySettings, value: string) => {
    const newDisplay = { ...display, [key]: value };
    setDisplay(newDisplay);
    
    // Apply theme immediately when changed
    if (key === 'theme') {
      applyTheme(value as 'light' | 'dark');
    }
  };

  const handlePreferenceChange = (key: keyof AppointmentPreferences, value: string | string[] | number) => {
    setPreferences(prev => ({ ...prev, [key]: value }));
  };

  const handleSaveSettings = () => {
    // In a real app, this would save to backend
    setShowSuccessMessage(true);
    setTimeout(() => setShowSuccessMessage(false), 3000);
  };

  const ToggleSwitch: React.FC<{ enabled: boolean; onChange: (enabled: boolean) => void }> = ({ enabled, onChange }) => (
    <button
      onClick={() => onChange(!enabled)}
      className={`
        relative inline-flex h-6 w-11 items-center rounded-full transition-colors
        ${enabled ? 'bg-blue-600' : 'bg-gray-200'}
      `}
    >
      <span
        className={`
          inline-block h-4 w-4 transform rounded-full bg-white transition-transform
          ${enabled ? 'translate-x-6' : 'translate-x-1'}
        `}
      />
    </button>
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-600 mt-1">Manage your account preferences and notification settings</p>
        </div>
        <Button
          variant="primary"
          onClick={handleSaveSettings}
          className="flex items-center"
        >
          <Save size={16} className="mr-2" />
          Save Changes
        </Button>
      </div>

      {/* Success Message */}
      {showSuccessMessage && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center">
            <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
            <p className="text-sm text-green-800">Settings saved successfully!</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Notification Preferences */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <Bell className="mr-2" />
            Notification Preferences
          </h2>
          
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="font-medium text-gray-900">Email Notifications</p>
                  <p className="text-sm text-gray-600">Receive appointment updates via email</p>
                </div>
              </div>
              <ToggleSwitch
                enabled={notifications.emailNotifications}
                onChange={(value) => handleNotificationChange('emailNotifications', value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Smartphone className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="font-medium text-gray-900">SMS Reminders</p>
                  <p className="text-sm text-gray-600">Get text message reminders</p>
                </div>
              </div>
              <ToggleSwitch
                enabled={notifications.smsReminders}
                onChange={(value) => handleNotificationChange('smsReminders', value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="font-medium text-gray-900">Queue Position Updates</p>
                  <p className="text-sm text-gray-600">Real-time queue status notifications</p>
                </div>
              </div>
              <ToggleSwitch
                enabled={notifications.queueUpdates}
                onChange={(value) => handleNotificationChange('queueUpdates', value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="font-medium text-gray-900">Appointment Confirmations</p>
                  <p className="text-sm text-gray-600">Confirmation messages for bookings</p>
                </div>
              </div>
              <ToggleSwitch
                enabled={notifications.appointmentConfirmations}
                onChange={(value) => handleNotificationChange('appointmentConfirmations', value)}
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Reminder Timing
              </label>
              <select
                value={notifications.reminderTiming}
                onChange={(e) => handleNotificationChange('reminderTiming', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="1hour">1 hour before</option>
                <option value="2hours">2 hours before</option>
                <option value="24hours">24 hours before</option>
                <option value="48hours">48 hours before</option>
              </select>
            </div>
          </div>
        </div>

        {/* Display & Accessibility */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <Type className="mr-2" />
            Display & Accessibility
          </h2>
          
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Theme Preference
              </label>
              <div className="flex space-x-3">
                <button
                  onClick={() => handleDisplayChange('theme', 'light')}
                  className={`
                    flex items-center px-4 py-2 rounded-md border transition-colors
                    ${display.theme === 'light'
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-300 hover:bg-gray-50'
                    }
                  `}
                >
                  <Sun className="mr-2" size={16} />
                  Light
                </button>
                <button
                  onClick={() => handleDisplayChange('theme', 'dark')}
                  className={`
                    flex items-center px-4 py-2 rounded-md border transition-colors
                    ${display.theme === 'dark'
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-300 hover:bg-gray-50'
                    }
                  `}
                >
                  <Moon className="mr-2" size={16} />
                  Dark
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Font Size
              </label>
              <select
                value={display.fontSize}
                onChange={(e) => handleDisplayChange('fontSize', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="small">Small</option>
                <option value="medium">Medium</option>
                <option value="large">Large</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 flex items-center">
                <Globe className="mr-2" size={16} />
                Language
              </label>
              <select
                value={display.language}
                onChange={(e) => handleDisplayChange('language', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="en">English</option>
                <option value="es">Spanish</option>
                <option value="fr">French</option>
              </select>
            </div>
          </div>
        </div>

        {/* Appointment Preferences */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <Clock className="mr-2" />
            Appointment Preferences
          </h2>
          
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Default Parish
              </label>
              <select
                value={preferences.defaultParish}
                onChange={(e) => handlePreferenceChange('defaultParish', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="1">Kingston</option>
                <option value="2">St. Andrew</option>
                <option value="3">St. Catherine</option>
                <option value="4">Clarendon</option>
                <option value="5">Manchester</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Preferred Time Slots
              </label>
              <div className="space-y-2">
                {['morning', 'afternoon', 'evening'].map((time) => (
                  <label key={time} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={preferences.preferredTimes.includes(time)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          handlePreferenceChange('preferredTimes', [...preferences.preferredTimes, time]);
                        } else {
                          handlePreferenceChange('preferredTimes', preferences.preferredTimes.filter(t => t !== time));
                        }
                      }}
                      className="mr-2 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="capitalize">{time} (9 AM - 12 PM)</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Default Reminder Time
              </label>
              <select
                value={preferences.reminderMinutes}
                onChange={(e) => handlePreferenceChange('reminderMinutes', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value={15}>15 minutes before</option>
                <option value={30}>30 minutes before</option>
                <option value={60}>1 hour before</option>
                <option value={120}>2 hours before</option>
              </select>
            </div>
          </div>
        </div>

        {/* Account Security */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <Shield className="mr-2" />
            Account Security
          </h2>
          
          <div className="space-y-4">
            <button className="w-full flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
              <div className="flex items-center">
                <Lock className="mr-3 h-5 w-5 text-gray-400" />
                <span className="font-medium text-gray-900">Change Password</span>
              </div>
              <span className="text-gray-400">→</span>
            </button>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center">
                <Shield className="mr-3 h-5 w-5 text-gray-400" />
                <div>
                  <p className="font-medium text-gray-900">Two-Factor Authentication</p>
                  <p className="text-sm text-gray-600">Add an extra layer of security</p>
                </div>
              </div>
              <ToggleSwitch
                enabled={false}
                onChange={() => {}}
              />
            </div>

            <button className="w-full flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
              <div className="flex items-center">
                <Clock className="mr-3 h-5 w-5 text-gray-400" />
                <span className="font-medium text-gray-900">Login History</span>
              </div>
              <span className="text-gray-400">→</span>
            </button>

            <button className="w-full flex items-center justify-between p-3 bg-red-50 hover:bg-red-100 rounded-lg transition-colors text-red-700">
              <div className="flex items-center">
                <X className="mr-3 h-5 w-5" />
                <span className="font-medium">Deactivate Account</span>
              </div>
              <span className="text-red-400">→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};