import React, { useState } from 'react';
import { Menu } from 'lucide-react';
import { Sidebar } from '../layout/Sidebar';
import { Dashboard } from '../dashboard/Dashboard';
import { BookAppointment } from '../appointments/BookAppointment';
import { ViewAppointments } from '../appointments/ViewAppointments';
import { QueueStatus } from '../queue/QueueStatus';
import { ProfilePage } from '../profile/ProfilePage';
import { SettingsPage } from '../settings/SettingsPage';

interface GovernmentAppProps {
  onLogout: () => void;
}

/**
 * Main government facilities application component with navigation and page routing
 */
export const GovernmentApp: React.FC<GovernmentAppProps> = ({ onLogout }) => {
  const [currentPage, setCurrentPage] = useState<string>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);

  const handlePageChange = (page: string) => {
    setCurrentPage(page);
    // Close sidebar on mobile after navigation
    setSidebarOpen(false);
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return (
          <Dashboard 
            onNavigateToBooking={() => setCurrentPage('book')}
            onNavigateToQueue={() => setCurrentPage('queue')}
            onNavigateToAppointments={() => setCurrentPage('appointments')}
          />
        );
      case 'book':
        return <BookAppointment onNavigateToDashboard={() => setCurrentPage('dashboard')} />;
      case 'appointments':
        return <ViewAppointments onNavigateToDashboard={() => setCurrentPage('dashboard')} />;
      case 'queue':
        return <QueueStatus />;
      case 'profile':
        return <ProfilePage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <Dashboard />;
    }
  };


  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar Navigation */}
      <Sidebar 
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
            >
              <Menu size={24} />
            </button>
            <div className="flex items-center space-x-2">
              <img 
                src="/Smartqlogo.png" 
                alt="SmartQ Logo" 
                className="h-6 w-auto"
              />
              <span className="text-lg font-semibold text-gray-900">SmartQ</span>
            </div>
            <div className="w-10" /> {/* Spacer for centering */}
          </div>
        </div>
        
        <main className="min-h-screen">
          {renderCurrentPage()}
        </main>
      </div>
    </div>
  );
};