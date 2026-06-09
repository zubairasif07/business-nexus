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
    default: 'bg-white border border-slate-200',
    subtle: 'bg-slate-50 border border-slate-100',
    gradient: 'bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200',
  }[variant];

  const hoverableClass = hoverable ? 'hover:shadow-lg hover:border-primary-200 transform hover:-translate-y-0.5 transition-smooth cursor-pointer' : '';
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
  const bgClass = gradient ? 'bg-gradient-to-r from-slate-700 to-slate-600 text-white' : 'bg-slate-50 border-b border-slate-200';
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
    <div className={`px-6 py-4 border-t border-slate-200 bg-slate-50 ${className}`}>
      {children}
    </div>
  );
};