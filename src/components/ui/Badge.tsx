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
    primary: 'bg-primary-100 text-primary-700 border border-primary-300',
    secondary: 'bg-secondary-100 text-secondary-700 border border-secondary-300',
    accent: 'bg-accent-100 text-accent-700 border border-accent-300',
    success: 'bg-success-100 text-success-700 border border-success-300',
    warning: 'bg-warning-100 text-warning-700 border border-warning-300',
    error: 'bg-error-100 text-error-700 border border-error-300',
    gray: 'bg-slate-100 text-slate-700 border border-slate-300',
    soft: 'bg-primary-50 text-primary-700 border border-primary-200',
  };
  
  const sizeClasses = {
    xs: 'text-xs px-2 py-1',
    sm: 'text-xs px-2.5 py-1',
    md: 'text-sm px-3 py-1.5',
    lg: 'text-base px-4 py-2',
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