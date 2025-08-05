/**
 * @fileoverview Main application component
 * @description Root component that handles authentication state and routing
 * between user and staff interfaces based on user type.
 */

import React from 'react';
import { AuthPage } from './components/auth/AuthPage';
import { GovernmentApp } from './components/government/GovernmentApp';
import { StaffApp } from './components/staff/StaffApp';
import { useAuth } from './hooks/useAuth';

function App() {
/**
 * Main App component that manages authentication and routing
 * 
 * Features:
 * - Authentication state management
 * - User type-based routing (staff vs visitor)
 * - Login/logout functionality
 * 
 * @returns The appropriate interface based on authentication state and user type
 */
  // Use the authentication hook for centralized auth management
  const { user, isAuthenticated, logout } = useAuth();

  // Determine user type from the authenticated user data
  const userType = user?.userType || 'visitor';

  // Route to appropriate interface based on authentication and user type
  if (isAuthenticated) {
    if (userType === 'staff') {
      return <StaffApp onLogout={logout} />;
    }
    return <GovernmentApp onLogout={logout} />;
  }

  // Show authentication page for unauthenticated users
  return <AuthPage onLogin={() => {}} />;
}

export default App;
