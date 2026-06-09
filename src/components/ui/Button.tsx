import React from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost' | 'link' | 'success' | 'warning' | 'error' | 'soft';
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  isLoading = false,
  leftIcon,
  rightIcon,
  children,
  className = '',
  disabled,
  ...props
}) => {
  // Modern base styles with better transitions and focus states
  const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-lg transition-smooth focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-secondary-950 active:scale-95';
  
  // Size styles - modern sizing
  const sizeStyles = {
    xs: 'text-xs px-2.5 py-1.5 gap-1.5',
    sm: 'text-sm px-3 py-2 gap-2',
    md: 'text-sm px-4 py-2.5 gap-2',
    lg: 'text-base px-6 py-3 gap-2',
    xl: 'text-lg px-8 py-3.5 gap-2',
  };
  
  // Modern variant styles with better contrast and subtle gradients
  const variantStyles = {
    primary: 'bg-gradient-to-r from-primary-600 to-primary-500 text-white hover:from-primary-500 hover:to-primary-450 focus:ring-primary-500/50 shadow-md hover:shadow-lg shadow-primary-500/10',
    secondary: 'bg-secondary-800 text-white hover:bg-secondary-700 focus:ring-secondary-650 shadow-sm border border-secondary-750',
    accent: 'bg-gradient-to-r from-accent-600 to-accent-500 text-white hover:from-accent-500 hover:to-accent-450 focus:ring-accent-500/50 shadow-md hover:shadow-lg shadow-accent-500/10',
    outline: 'border-2 border-primary-500/30 bg-transparent text-primary-400 hover:bg-primary-500/10 hover:border-primary-500/50 focus:ring-primary-500/50',
    ghost: 'bg-transparent text-secondary-400 hover:bg-secondary-800/80 focus:ring-secondary-800 hover:text-white',
    soft: 'bg-primary-950/40 border border-primary-800/20 text-primary-400 hover:bg-primary-950/80 focus:ring-primary-500/30',
    link: 'bg-transparent text-primary-400 hover:text-primary-300 hover:underline focus:ring-primary-500/50 p-0',
    success: 'bg-success-600 text-white hover:bg-success-500 focus:ring-success-500/50 shadow-md',
    warning: 'bg-warning-600 text-white hover:bg-warning-500 focus:ring-warning-500/50 shadow-md',
    error: 'bg-error-600 text-white hover:bg-error-500 focus:ring-error-500/50 shadow-md',
  };
  
  // Loading and disabled states
  const loadingClass = isLoading ? 'opacity-70 cursor-not-allowed' : '';
  const widthClass = fullWidth ? 'w-full' : '';
  const disabledClass = disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : '';
  
  const combinedClassName = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${widthClass} ${loadingClass} ${disabledClass} ${className}`;
  
  return (
    <button
      className={combinedClassName}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && (
        <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      )}
      
      {!isLoading && leftIcon && leftIcon}
      {children}
      {!isLoading && rightIcon && rightIcon}
    </button>
  );
};