import React, { forwardRef } from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  startAdornment?: React.ReactNode;
  endAdornment?: React.ReactNode;
  fullWidth?: boolean;
  variant?: 'default' | 'subtle';
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({
  label,
  error,
  helperText,
  startAdornment,
  endAdornment,
  fullWidth = false,
  variant = 'default',
  className = '',
  ...props
}, ref) => {
  
  const widthClass = fullWidth ? 'w-full' : '';
  
  const errorClass = error 
    ? 'border-error-500/50 focus:border-error-500 focus:ring-error-500 bg-error-950/20 text-white placeholder-error-400/40' 
    : 'border-secondary-850 focus:border-primary-500 focus:ring-primary-500/30 bg-secondary-900 text-white placeholder-secondary-500';
  
  const variantClass = variant === 'subtle' 
    ? 'border-secondary-900 bg-secondary-950/60' 
    : '';

  const inputBaseClass = `block w-full rounded-lg border-2 px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-offset-0 sm:text-sm transition-smooth ${errorClass} ${variantClass}`;
  const adornmentLeftClass = startAdornment ? 'pl-10' : '';
  const adornmentRightClass = endAdornment ? 'pr-10' : '';
  
  return (
    <div className={`${widthClass} ${className}`}>
      {label && (
        <label className="block text-sm font-semibold text-secondary-200 mb-2">
          {label}
        </label>
      )}
      
      <div className="relative">
        {startAdornment && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-secondary-400">
            {startAdornment}
          </div>
        )}
        
        <input
          ref={ref}
          className={`${inputBaseClass} ${adornmentLeftClass} ${adornmentRightClass}`}
          {...props}
        />
        
        {endAdornment && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-secondary-400">
            {endAdornment}
          </div>
        )}
      </div>
      
      {(error || helperText) && (
        <p className={`mt-1.5 text-xs font-medium ${error ? 'text-error-450' : 'text-secondary-400'}`}>
          {error || helperText}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'Input';