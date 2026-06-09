import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
  variant?: 'default' | 'subtle' | 'gradient';
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  onClick,
  hoverable = false,
  variant = 'default',
}) => {
  const variantClass = {
    default: 'bg-secondary-900 border border-secondary-800/80',
    subtle: 'bg-secondary-950/40 border border-secondary-900/60',
    gradient: 'bg-gradient-to-br from-secondary-900 to-secondary-950 border border-secondary-800',
  }[variant];

  const hoverableClass = hoverable ? 'hover:shadow-lg hover:border-primary-500/30 transform hover:-translate-y-0.5 transition-smooth cursor-pointer hover:shadow-primary-500/5' : '';
  const clickableClass = onClick ? 'cursor-pointer' : '';
  
  return (
    <div 
      className={`rounded-xl shadow-sm overflow-hidden ${variantClass} ${hoverableClass} ${clickableClass} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

interface CardHeaderProps {
  children: React.ReactNode;
  className?: string;
  gradient?: boolean;
}

export const CardHeader: React.FC<CardHeaderProps> = ({
  children,
  className = '',
  gradient = false,
}) => {
  const bgClass = gradient ? 'bg-gradient-to-r from-secondary-800 to-secondary-900 text-white' : 'bg-secondary-900/50 border-b border-secondary-800/80';
  return (
    <div className={`px-6 py-5 ${bgClass} ${className}`}>
      {children}
    </div>
  );
};

interface CardBodyProps {
  children: React.ReactNode;
  className?: string;
}

export const CardBody: React.FC<CardBodyProps> = ({
  children,
  className = '',
}) => {
  return (
    <div className={`px-6 py-5 ${className}`}>
      {children}
    </div>
  );
};

interface CardFooterProps {
  children: React.ReactNode;
  className?: string;
}

export const CardFooter: React.FC<CardFooterProps> = ({
  children,
  className = '',
}) => {
  return (
    <div className={`px-6 py-4 border-t border-secondary-800 bg-secondary-900/30 ${className}`}>
      {children}
    </div>
  );
};