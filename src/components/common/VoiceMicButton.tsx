import React from 'react';
import { Mic, MicOff, Radio } from 'lucide-react';

interface VoiceMicButtonProps {
  isListening: boolean;
  onStart: () => void;
  onStop: () => void;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}

const VoiceMicButton: React.FC<VoiceMicButtonProps> = ({
  isListening,
  onStart,
  onStop,
  disabled = false,
  size = 'lg',
  label,
}) => {
  const sizeClasses = {
    sm: 'w-10 h-10',
    md: 'w-14 h-14',
    lg: 'w-20 h-20 sm:w-24 sm:h-24',
  };

  const iconSizes = {
    sm: 'w-5 h-5',
    md: 'w-6 h-6',
    lg: 'w-10 h-10 sm:w-12 sm:h-12',
  };

  const handleClick = () => {
    if (disabled) return;
    if (isListening) {
      onStop();
    } else {
      onStart();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative">
        {/* Animated sound ripple rings while listening */}
        {isListening && (
          <>
            <span className="absolute -inset-3 sm:-inset-4 rounded-full bg-rose-500/20 animate-ping opacity-75" />
            <span className="absolute -inset-6 sm:-inset-8 rounded-full bg-rose-500/10 animate-pulse duration-700" />
          </>
        )}

        <button
          type="button"
          onClick={handleClick}
          disabled={disabled}
          aria-label={isListening ? 'Stop listening' : 'Start speaking'}
          className={`relative rounded-full flex items-center justify-center transition-all duration-300 shadow-xl focus:outline-none focus:ring-4 ${
            sizeClasses[size]
          } ${
            isListening
              ? 'bg-gradient-to-tr from-rose-600 to-red-500 text-white shadow-rose-600/40 focus:ring-rose-300 scale-105'
              : 'bg-gradient-to-tr from-emerald-600 to-green-500 text-white hover:from-emerald-700 hover:to-green-600 shadow-emerald-600/30 focus:ring-emerald-300 hover:scale-105 active:scale-95'
          } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {isListening ? (
            <MicOff className={`${iconSizes[size]} animate-pulse`} />
          ) : (
            <Mic className={iconSizes[size]} />
          )}
        </button>
      </div>

      {label && (
        <div className="mt-3 flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-700">
          {isListening && <Radio className="w-3.5 h-3.5 text-rose-500 animate-pulse" />}
          <span>{label}</span>
        </div>
      )}
    </div>
  );
};

export default VoiceMicButton;
