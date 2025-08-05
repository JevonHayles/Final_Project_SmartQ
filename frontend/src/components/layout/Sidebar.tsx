/**
 * @fileoverview Main navigation sidebar for user interface
 * @description Provides navigation menu for citizens using the appointment system
 * with responsive design and mobile support.
 */

import React from 'react';
import { 
  Home, 
  Calendar, 
  Clock, 
  User, 
  Settings, 
  LogOut,
  Plus,
  Menu,
  X
} from 'lucide-react';

interface SidebarProps {
  /** Currently active page identifier */
  currentPage: string;
  /** Callback function when page changes */
  onPageChange: (page: string) => void;
  /** Callback function for user logout */
  onLogout: () => void;
  /** Whether sidebar is open (mobile) */
  isOpen: boolean;
  /** Callback to toggle sidebar visibility */
  onToggle: () => void;
}

/**
 * Navigation sidebar component for the government facilities appointment system
 * 
 * Features:
 * - Responsive design with mobile overlay
 * - Active page highlighting
 * - Logo and branding display
 * - Logout functionality
 * 
 * @param currentPage - Currently active page for highlighting
 * @param onPageChange - Function called when user selects a different page
 * @param onLogout - Function called when user clicks logout
 * @param isOpen - Controls sidebar visibility on mobile
 * @param onToggle - Function to toggle sidebar on mobile
 */
export const Sidebar: React.FC<SidebarProps> = ({ 
  currentPage, 
  onPageChange, 
  onLogout,
  isOpen,
  onToggle
}) => {
  /** Navigation menu items configuration */
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'book', label: 'Book Appointment', icon: Plus },
    { id: 'appointments', label: 'My Appointments', icon: Calendar },
    { id: 'queue', label: 'Queue Status', icon: Clock },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={onToggle}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        bg-white shadow-lg h-full w-64 fixed left-0 top-0 z-30 transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Mobile Close Button */}
        <button
          onClick={onToggle}
          className="lg:hidden absolute top-4 right-4 p-2 rounded-md text-gray-500 hover:text-gray-700 hover:bg-gray-100"
        >
          <X size={20} />
        </button>

      {/* Logo Section */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="bg-blue-600 p-2 rounded-lg">
            <img 
              src="/Smartqlogo.png" 
              alt="SmartQ Logo" 
              className="h-8 w-auto"
            />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">SmartQ</h1>
            <p className="text-sm text-gray-500">Appointment Manager</p>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="mt-6 px-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            
            return (
              <li key={item.id}>
                <button
                  onClick={() => onPageChange(item.id)}
                  className={`
                    w-full flex items-center px-4 py-3 text-left rounded-lg transition-all duration-200
                    ${isActive 
                      ? 'bg-blue-50 text-blue-700 border-r-4 border-blue-700' 
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }
                  `}
                >
                  <Icon size={20} className="mr-3" />
                  <span className="font-medium">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Logout Section */}
      <div className="absolute bottom-6 left-4 right-4">
        <button
          onClick={onLogout}
          className="w-full flex items-center px-4 py-3 text-gray-600 hover:bg-red-50 hover:text-red-600 rounded-lg transition-all duration-200"
        >
          <LogOut size={20} className="mr-3" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
      </div>
    </>
  );
};