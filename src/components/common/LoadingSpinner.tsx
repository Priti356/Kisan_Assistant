import React from 'react';
import { Sprout } from 'lucide-react';

interface LoadingSpinnerProps {
  message?: string;
  size?: 'sm' | 'md' | 'lg';
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ message, size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-5 h-5',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 gap-3">
      <div className="relative">
        <div className={`rounded-full border-4 border-emerald-100 border-t-emerald-600 animate-spin ${sizeClasses[size]}`} />
        <div className="absolute inset-0 flex items-center justify-center text-emerald-600">
          <Sprout className="w-3.5 h-3.5 animate-pulse" />
        </div>
      </div>
      {message && (
        <p className="text-xs sm:text-sm font-medium text-slate-600 animate-pulse">
          {message}
        </p>
      )}
    </div>
  );
};

export default LoadingSpinner;
