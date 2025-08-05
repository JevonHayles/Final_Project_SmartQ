import React, { useState } from 'react';
import { Mail, Lock, User, Building2, Shield, Users } from 'lucide-react';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { 
  AuthMode, 
  LoginFormData, 
  SignupFormData, 
  FormErrors,
  AuthState 
} from '../../types/auth';
import { validateLoginForm, validateSignupForm } from '../../utils/validation';

import { DEMO_CREDENTIALS } from '../../data/constants';

interface AuthFormProps {
  mode: AuthMode;
  onSubmit: (data: LoginFormData | SignupFormData) => Promise<void>;
  authState: AuthState;
}

/**
 * Authentication form component handling both login and signup flows
 */
export const AuthForm: React.FC<AuthFormProps> = ({ mode, onSubmit, authState }) => {
  const [loginData, setLoginData] = useState<LoginFormData>({
    email: '',
    password: ''
  });

  const [signupData, setSignupData] = useState<SignupFormData>({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    userType: 'visitor'
  });

  const [errors, setErrors] = useState<FormErrors>({});

  /**
   * Handle form submission with validation
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    let validationErrors: FormErrors;
    let formData: LoginFormData | SignupFormData;

    if (mode === 'login') {
      validationErrors = validateLoginForm(loginData);
      formData = loginData;
    } else {
      validationErrors = validateSignupForm(signupData);
      formData = signupData;
    }

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      try {
        // Submit form data to backend
        await onSubmit(formData);
      } catch (error) {
        // Error handling is managed by parent component
        console.error('Form submission error:', error);
      }
    }
  };

  /**
   * Handle input changes for login form
   */
  const handleLoginChange = (field: keyof LoginFormData, value: string) => {
    setLoginData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  /**
   * Handle input changes for signup form
   */
  const handleSignupChange = (field: keyof SignupFormData, value: string) => {
    setSignupData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  if (mode === 'login') {
    return (
      <form onSubmit={handleSubmit} className="space-y-6" noValidate>
        <Input
          id="email"
          type="email"
          label="Email Address"
          value={loginData.email}
          onChange={(e) => handleLoginChange('email', e.target.value)}
          error={errors.email}
          icon={<Mail size={20} />}
          required
          autoComplete="email"
          placeholder="Enter your email address"
        />

        <Input
          id="password"
          type="password"
          label="Password"
          value={loginData.password}
          onChange={(e) => handleLoginChange('password', e.target.value)}
          error={errors.password}
          icon={<Lock size={20} />}
          showPasswordToggle={true}
          required
          autoComplete="current-password"
          placeholder="Enter your password"
        />

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full"
          isLoading={authState.isLoading}
        >
          Sign In
        </Button>
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          id="firstName"
          type="text"
          label="First Name"
          value={signupData.firstName}
          onChange={(e) => handleSignupChange('firstName', e.target.value)}
          error={errors.firstName}
          icon={<User size={20} />}
          required
          autoComplete="given-name"
          placeholder="First name"
        />

        <Input
          id="lastName"
          type="text"
          label="Last Name"
          value={signupData.lastName}
          onChange={(e) => handleSignupChange('lastName', e.target.value)}
          error={errors.lastName}
          icon={<User size={20} />}
          required
          autoComplete="family-name"
          placeholder="Last name"
        />
      </div>

      <Input
        id="email"
        type="email"
        label="Email Address"
        value={signupData.email}
        onChange={(e) => handleSignupChange('email', e.target.value)}
        error={errors.email}
        icon={<Mail size={20} />}
        required
        autoComplete="email"
        placeholder="Enter your email address"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          id="password"
          type="password"
          label="Password"
          value={signupData.password}
          onChange={(e) => handleSignupChange('password', e.target.value)}
          error={errors.password}
          icon={<Lock size={20} />}
          showPasswordToggle={true}
          required
          autoComplete="new-password"
          placeholder="Create password"
        />

        <Input
          id="confirmPassword"
          type="password"
          label="Confirm Password"
          value={signupData.confirmPassword}
          onChange={(e) => handleSignupChange('confirmPassword', e.target.value)}
          error={errors.confirmPassword}
          icon={<Lock size={20} />}
          showPasswordToggle={true}
          required
          autoComplete="new-password"
          placeholder="Confirm password"
        />
      </div>

      <div className="space-y-1">
        <label className="block text-sm font-medium text-gray-700">
          User Type <span className="text-red-500 ml-1">*</span>
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="relative flex items-center p-3 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-50 transition-colors">
            <input
              type="radio"
              name="userType"
              value="staff"
              checked={signupData.userType === 'staff'}
              onChange={(e) => handleSignupChange('userType', e.target.value)}
              className="sr-only"
            />
            <div className={`
              flex items-center justify-center w-5 h-5 border-2 rounded-full mr-3
              ${signupData.userType === 'staff' 
                ? 'border-blue-600 bg-blue-600' 
                : 'border-gray-300'
              }
            `}>
              {signupData.userType === 'staff' && (
                <div className="w-2 h-2 bg-white rounded-full" />
              )}
            </div>
            <div className="flex items-center">
              <Shield size={20} className="text-blue-600 mr-2" />
              <span className="text-sm font-medium text-gray-700">Staff Member</span>
            </div>
          </label>

          <label className="relative flex items-center p-3 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-50 transition-colors">
            <input
              type="radio"
              name="userType"
              value="visitor"
              checked={signupData.userType === 'visitor'}
              onChange={(e) => handleSignupChange('userType', e.target.value)}
              className="sr-only"
            />
            <div className={`
              flex items-center justify-center w-5 h-5 border-2 rounded-full mr-3
              ${signupData.userType === 'visitor' 
                ? 'border-blue-600 bg-blue-600' 
                : 'border-gray-300'
              }
            `}>
              {signupData.userType === 'visitor' && (
                <div className="w-2 h-2 bg-white rounded-full" />
              )}
            </div>
            <div className="flex items-center">
              <Users size={20} className="text-green-600 mr-2" />
              <span className="text-sm font-medium text-gray-700">User</span>
            </div>
          </label>
        </div>
        {errors.userType && (
          <p className="text-sm text-red-600" role="alert">
            {errors.userType}
          </p>
        )}
      </div>


      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="w-full"
        isLoading={authState.isLoading}
      >
        Create Account
      </Button>
    </form>
  );
};