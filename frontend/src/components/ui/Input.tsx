/**
 * @fileoverview Reusable Input component with label, validation, and icon support
 * @description Provides a consistent input interface with built-in error handling,
 * password visibility toggle, and accessibility features.
 */

import React, { forwardRef } from 'react';
import { Eye, EyeOff } from 'lucide-react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Label text displayed above the input field */
  label: string;
  /** Error message to display below the input */
  error?: string;
  /** Icon element to display on the left side of the input */
  icon?: React.ReactNode;
  /** Enables password visibility toggle for password inputs */
  showPasswordToggle?: boolean;
}

/**
 * Reusable Input component with label, error handling, and icon support
 * 
 * Features:
 * - Automatic label association for accessibility
 * - Error state styling and message display
 * - Optional left-side icon
 * - Password visibility toggle for password fields
 * - Required field indicator
 * 
 * @param label - Text label displayed above the input
 * @param error - Error message to show below input (triggers error styling)
 * @param icon - React element to display as left icon
 * @param showPasswordToggle - Adds eye icon to toggle password visibility
 * @param className - Additional CSS classes
 * @param props - Standard HTML input attributes
 * 
 * @example
 * <Input
 *   label="Email Address"
 *   type="email"
 *   icon={<Mail size={20} />}
 *   error={errors.email}
 *   required
 * />
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, showPasswordToggle = false, className = '', ...props }, ref) => {
    // State for password visibility toggle
    const [showPassword, setShowPassword] = React.useState(false);
    
    /**
     * Toggles password visibility state
     */
    const togglePasswordVisibility = () => {
      setShowPassword(!showPassword);
    };

    /**
     * Determines the actual input type based on password toggle state
     * @returns The input type to use
     */
    const getInputType = () => {
      if (showPasswordToggle && props.type === 'password') {
        return showPassword ? 'text' : 'password';
      }
      return props.type;
    };

    return (
      <div className="space-y-1">
        {/* Input label with required indicator */}
        <label 
          htmlFor={props.id} 
          className="block text-sm font-medium text-gray-700"
        >
          {label}
          {props.required && <span className="text-red-500 ml-1">*</span>}
        </label>
        
        {/* Input container with icon and toggle support */}
        <div className="relative">
          {/* Left-side icon */}
          {icon && (
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <div className="text-gray-400">
                {icon}
              </div>
            </div>
          )}
          
          {/* Main input field */}
          <input
            ref={ref}
            type={getInputType()}
            className={`
              block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm
              placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 
              focus:border-blue-500 transition-colors duration-200
              ${icon ? 'pl-10' : ''}
              ${showPasswordToggle ? 'pr-10' : ''}
              ${error ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : ''}
              ${className}
            `}
            {...props}
            type={getInputType()}
          />
          
          {/* Password visibility toggle button */}
          {showPasswordToggle && (
            <button
              type="button"
              onClick={togglePasswordVisibility}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors duration-200 focus:outline-none"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (
                <EyeOff size={20} />
              ) : (
                <Eye size={20} />
              )}
            </button>
          )}
        </div>
        
        {/* Error message display */}
        {error && (
          <p className="text-sm text-red-600" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }
);

// Set display name for debugging
Input.displayName = 'Input';