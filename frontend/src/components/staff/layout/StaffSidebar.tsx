/**
 * @fileoverview Staff navigation sidebar component
 * @description Provides navigation menu specifically designed for staff members
 * with queue management, analytics, and administrative features.
 */

import React from 'react';
import { 
  Home, 
  Users, 
  BarChart3, 
  User, 
  Settings, 
  LogOut,
  Shield,
  Menu,
  X
} from 'lucide-react';

interface StaffSidebarProps {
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
 * Navigation sidebar component for the staff dashboard
 * 
 * Features:
 * - Staff-specific navigation items
 * - Responsive mobile design with overlay
 * - Active page highlighting
 * - Staff branding and identification
 * - Secure logout functionality
 * 
 * @param currentPage - Currently active page for highlighting
 * @param onPageChange - Function called when staff selects a different page
 * @param onLogout - Function called when staff clicks logout
 * @param isOpen - Controls sidebar visibility on mobile
 * @param onToggle - Function to toggle sidebar on mobile
 */
export const StaffSidebar: React.FC<StaffSidebarProps> = ({ 
  currentPage, 
  onPageChange, 
  onLogout,
  isOpen,
  onToggle
}) => {
  /** Staff navigation menu items configuration */
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'queue', label: 'Queue Management', icon: Users },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={onToggle}
          aria-label="Close navigation menu"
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
          aria-label="Close navigation menu"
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
              <h1 className="text-xl font-bold text-gray-900">SmartQ Staff</h1>
              <p className="text-sm text-gray-500 flex items-center">
                <Shield size={12} className="mr-1" />
                Staff Dashboard
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="mt-6 px-4" role="navigation" aria-label="Staff navigation">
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
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <Icon size={20} className="mr-3" aria-hidden="true" />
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
            aria-label="Logout from staff dashboard"
          >
            <LogOut size={20} className="mr-3" aria-hidden="true" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>
    </>
  );
};