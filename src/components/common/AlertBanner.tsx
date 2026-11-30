import React from 'react';
import { AlertCircle, CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';

interface AlertBannerProps {
  type?: 'info' | 'success' | 'warning' | 'error';
  title?: string;
  message: string;
  onClose?: () => void;
  actionText?: string;
  onAction?: () => void;
}

const AlertBanner: React.FC<AlertBannerProps> = ({
  type = 'info',
  title,
  message,
  onClose,
  actionText,
  onAction,
}) => {
  const styles = {
    info: {
      bg: 'bg-sky-50 border-sky-200 text-sky-900',
      icon: <Info className="w-5 h-5 text-sky-600 flex-shrink-0" />,
      btn: 'text-sky-700 hover:text-sky-900 font-semibold',
    },
    success: {
      bg: 'bg-emerald-50 border-emerald-200 text-emerald-900',
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />,
      btn: 'text-emerald-700 hover:text-emerald-900 font-semibold',
    },
    warning: {
      bg: 'bg-amber-50 border-amber-200 text-amber-900',
      icon: <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" />,
      btn: 'text-amber-700 hover:text-amber-900 font-semibold',
    },
    error: {
      bg: 'bg-rose-50 border-rose-200 text-rose-900',
      icon: <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0" />,
      btn: 'text-rose-700 hover:text-rose-900 font-semibold',
    },
  };

  const current = styles[type];

  return (
    <div className={`p-4 rounded-2xl border ${current.bg} flex items-start justify-between gap-3 shadow-sm`}>
      <div className="flex items-start gap-3">
        {current.icon}
        <div>
          {title && <h5 className="font-bold text-sm mb-0.5">{title}</h5>}
          <p className="text-xs sm:text-sm leading-relaxed">{message}</p>
          {actionText && onAction && (
            <button
              onClick={onAction}
              className={`mt-2 text-xs underline ${current.btn}`}
            >
              {actionText}
            </button>
          )}
        </div>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-slate-600 p-1"
          aria-label="Dismiss alert"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};

export default AlertBanner;
