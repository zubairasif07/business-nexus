import React from 'react';

export type BadgeVariant = 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'error' | 'gray' | 'soft';
export type BadgeSize = 'xs' | 'sm' | 'md' | 'lg';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  rounded?: boolean;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  rounded = false,
  className = '',
}) => {
  const variantClasses = {
    primary: 'bg-primary-950/40 text-primary-400 border border-primary-800/30',
    secondary: 'bg-secondary-800/40 text-secondary-300 border border-secondary-750/30',
    accent: 'bg-accent-950/40 text-accent-400 border border-accent-800/30',
    success: 'bg-success-950/40 text-success-400 border border-success-800/30',
    warning: 'bg-warning-950/40 text-warning-400 border border-warning-800/30',
    error: 'bg-error-950/40 text-error-400 border border-error-800/30',
    gray: 'bg-secondary-800/60 text-secondary-300 border border-secondary-700/40',
    soft: 'bg-primary-950/20 text-primary-450 border border-primary-900/20',
  };
  
  const sizeClasses = {
    xs: 'text-xs px-2 py-0.5',
    sm: 'text-xs px-2.5 py-1',
    md: 'text-sm px-3 py-1',
    lg: 'text-base px-4 py-1.5',
  };
  
  const roundedClass = rounded ? 'rounded-full' : 'rounded-lg';
  
  return (
    <span
      className={`inline-flex items-center font-semibold ${roundedClass} ${variantClasses[variant]} ${sizeClasses[size]} transition-smooth ${className}`}
    >
      {children}
    </span>
  );
};