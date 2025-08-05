import React, { useState } from 'react';
import { Shield, AlertCircle, CheckCircle } from 'lucide-react';
import { AuthForm } from './AuthForm';
import { useAuth } from '../../hooks/useAuth';
import { 
  AuthMode, 
  LoginFormData, 
  SignupFormData, 
  AuthState 
} from '../../types/auth';

interface AuthPageProps {
  onLogin: (userType: 'staff' | 'visitor') => void;
}

/**
 * Main authentication page component with login/signup toggle
 */
export const AuthPage: React.FC<AuthPageProps> = ({ onLogin }) => {
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const { login, register, isLoading, error, clearError } = useAuth();

  /**
   * Handle form submission for both login and signup
   */
  const handleAuthSubmit = async (data: LoginFormData | SignupFormData) => {
    clearError();

    try {
      if (authMode === 'login') {
        await login(data as LoginFormData);
        // The useAuth hook will handle the login and user type detection
        // We don't need to call onLogin here as it's handled in the useEffect below
      } else {
        await register(data as SignupFormData);
        // The useAuth hook will handle the registration and user type detection
        // We don't need to call onLogin here as it's handled in the useEffect below
      }
    } catch (error) {
      // Error is handled by the useAuth hook
      console.error('Authentication failed:', error);
    }
  };

  /**
   * Monitor authentication state and route user when logged in
   */
  React.useEffect(() => {
    // This effect will run when the user state changes in useAuth
    // The actual routing logic should be handled in the parent App component
    // based on the authentication state from useAuth
  }, []);

  /**
   * Toggle between login and signup modes
   */
  const toggleAuthMode = () => {
    setAuthMode(prev => prev === 'login' ? 'signup' : 'login');
    clearError();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header Section */}
        <div className="text-center mb-8">
          {/* Logo Section */}
          <div className="flex items-center justify-center mb-6">
            <div className="bg-white p-4 rounded-full shadow-lg border border-gray-200">
              <img 
                src="/Smartqlogo.png" 
                alt="SmartQ Logo" 
                className="h-12 w-auto"
              />
            </div>
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            SmartQ Government Facilities
          </h1>
          <p className="text-gray-600 text-sm">
            {authMode === 'login' 
              ? 'Sign in to manage your appointments' 
              : 'Create your account to get started'
            }
          </p>
        </div>

        {/* Main Form Card */}
        <div className="bg-white rounded-lg shadow-xl border border-gray-200 p-8">
          {/* Mode Toggle */}
          <div className="flex bg-gray-100 rounded-lg p-1 mb-6">
            <button
              onClick={() => setAuthMode('login')}
              className={`
                flex-1 py-2 px-4 text-sm font-medium rounded-md transition-all duration-200
                ${authMode === 'login'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
                }
              `}
            >
              Sign In
            </button>
            <button
              onClick={() => setAuthMode('signup')}
              className={`
                flex-1 py-2 px-4 text-sm font-medium rounded-md transition-all duration-200
                ${authMode === 'signup'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
                }
              `}
            >
              Sign Up
            </button>
          </div>

          {/* Error Display */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md">
              <div className="flex items-center">
                <AlertCircle size={20} className="text-red-600 mr-2" />
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          )}

          {/* Authentication Form */}
          <AuthForm
            mode={authMode}
            onSubmit={handleAuthSubmit}
            authState={{ isLoading, error, isAuthenticated: false }}
          />

          {/* Additional Links */}
          {authMode === 'login' && (
            <div className="mt-6 text-center">
              <button className="text-sm text-blue-600 hover:text-blue-700 transition-colors">
                Forgot your password?
              </button>
            </div>
          )}
        </div>

        {/* Footer Information */}
        <div className="mt-8 text-center">
          <div className="flex items-center justify-center text-sm text-gray-500 mb-2">
            <Shield size={16} className="mr-1" />
            <span>Secure government facility access</span>
          </div>
          <p className="text-xs text-gray-400">
            By using this system, you agree to comply with all facility security policies
          </p>
        </div>
      </div>
    </div>
  );
};