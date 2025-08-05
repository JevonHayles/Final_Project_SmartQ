/**
 * @fileoverview Main staff application component
 * @description Root component for staff interface with navigation and page routing
 * Provides queue management, analytics, and administrative functionality.
 */

import React, { useState } from 'react';
import { Menu } from 'lucide-react';
import { StaffSidebar } from './layout/StaffSidebar';
import { StaffDashboard } from './dashboard/StaffDashboard';
import { QueueManagement } from './queue/QueueManagement';
import { Analytics } from './analytics/Analytics';
import { ProfilePage } from '../profile/ProfilePage';
import { SettingsPage } from '../settings/SettingsPage';

interface StaffAppProps {
  /** Callback function for user logout */
  onLogout: () => void;
}

/**
 * Main staff application component with navigation and page routing
 * 
 * Features:
 * - Staff-specific navigation and pages
 * - Queue management interface
 * - Analytics and reporting
 * - Responsive mobile design
 * - Profile and settings management
 * 
 * @param onLogout - Function called when staff member logs out
 */
export const StaffApp: React.FC<StaffAppProps> = ({ onLogout }) => {
  // Navigation state
  const [currentPage, setCurrentPage] = useState<string>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);

  /**
   * Handles page navigation and closes mobile sidebar
   * @param page - Page identifier to navigate to
   */
  const handlePageChange = (page: string) => {
    setCurrentPage(page);
    // Close sidebar on mobile after navigation
    setSidebarOpen(false);
  };

  /**
   * Toggles sidebar visibility on mobile devices
   */
  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  /**
   * Renders the appropriate page component based on current page
   * @returns React component for the current page
   */
  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <StaffDashboard onNavigateToQueue={() => setCurrentPage('queue')} />;
      case 'queue':
        return <QueueManagement />;
      case 'analytics':
        return <Analytics />;
      case 'profile':
        return <ProfilePage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <StaffDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar Navigation */}
      <StaffSidebar 
        currentPage={currentPage}
        onPageChange={handlePageChange}
        onLogout={onLogout}
        isOpen={sidebarOpen}
        onToggle={toggleSidebar}
      />
      
      {/* Main Content Area */}
      <div className="flex-1 lg:ml-64">
        {/* Mobile Header */}
        <div className="lg:hidden bg-white shadow-sm border-b border-gray-200 px-4 py-3">
          <div className="flex items-center justify-between">
            <button
              onClick={toggleSidebar}
              className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              aria-label="Toggle navigation menu"
            >
              <Menu size={24} />
            </button>
            <div className="flex items-center space-x-2">
              <img 
                src="/Smartqlogo.png" 
                alt="SmartQ Logo" 
                className="h-6 w-auto"
              />
              <span className="text-lg font-semibold text-gray-900">SmartQ Staff</span>
            </div>
            <div className="w-10" /> {/* Spacer for centering */}
          </div>
        </div>
        
        {/* Main Page Content */}
        <main className="min-h-screen">
          {renderCurrentPage()}
        </main>
      </div>
    </div>
  );
};