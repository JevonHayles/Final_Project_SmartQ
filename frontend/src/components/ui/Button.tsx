/**
 * @fileoverview Reusable Button component with multiple variants, sizes, and loading states
 * @description Provides a consistent button interface across the application with proper
 * accessibility features and visual feedback states.
 */

import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style variant of the button */
  variant?: 'primary' | 'secondary' | 'outline';
  /** Size variant affecting padding and text size */
  size?: 'sm' | 'md' | 'lg';
  /** Shows loading spinner and disables interaction */
  isLoading?: boolean;
  /** Button content - text, icons, or other React elements */
  children: React.ReactNode;
}

/**
 * Reusable Button component with variants, sizes, and loading states
 * 
 * @param variant - Visual style: 'primary' (blue), 'secondary' (gray), 'outline' (bordered)
 * @param size - Size variant: 'sm', 'md', 'lg' affecting padding and text size
 * @param isLoading - When true, shows spinner and disables button interaction
 * @param children - Button content (text, icons, etc.)
 * @param className - Additional CSS classes to apply
 * @param disabled - Disables button interaction
 * @param props - Additional HTML button attributes
 * 
 * @example
 * <Button variant="primary" size="lg" isLoading={submitting}>
 *   Submit Form
 * </Button>
 */
export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  children,
  className = '',
  disabled,
  ...props
}) => {
  // Base styles applied to all button variants
  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  // Variant-specific color and styling classes
  const variantClasses = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-500',
    secondary: 'bg-gray-600 hover:bg-gray-700 text-white focus:ring-gray-500',
    outline: 'border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 focus:ring-blue-500'
  };
  
  // Size-specific padding and text size classes
  const sizeClasses = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base'
  };

  return (
    <button
      className={`
        ${baseClasses}
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${className}
      `}
      disabled={disabled || isLoading}
      {...props}
    >
      {/* Loading spinner - only shown when isLoading is true */}
      {isLoading && (
        <svg 
          className="animate-spin -ml-1 mr-2 h-4 w-4" 
          xmlns="http://www.w3.org/2000/svg" 
          fill="none" 
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle 
            className="opacity-25" 
            cx="12" 
            cy="12" 
            r="10" 
            stroke="currentColor" 
            strokeWidth="4"
          />
          <path 
            className="opacity-75" 
            fill="currentColor" 
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {children}
    </button>
  );
};