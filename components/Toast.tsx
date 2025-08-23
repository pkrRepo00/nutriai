import React, { useState, useEffect } from 'react';
import { Toast as ToastType } from '../types';
import { CheckCircleIcon, XCircleIcon, InfoIcon, CloseIcon, TrophyIcon } from './icons';

interface ToastProps {
  toast: ToastType;
  onDismiss: (id: number) => void;
}

const icons = {
  success: <CheckCircleIcon className="h-6 w-6 text-green-500" />,
  error: <XCircleIcon className="h-6 w-6 text-red-500" />,
  info: <InfoIcon className="h-6 w-6 text-blue-500" />,
  achievement: <TrophyIcon className="h-6 w-6 text-yellow-500" />,
};

const bgColors = {
  success: 'bg-green-50 dark:bg-green-900/50 border-green-200 dark:border-green-700',
  error: 'bg-red-50 dark:bg-red-900/50 border-red-200 dark:border-red-700',
  info: 'bg-blue-50 dark:bg-blue-900/50 border-blue-200 dark:border-blue-700',
  achievement: 'bg-yellow-50 dark:bg-yellow-900/50 border-yellow-300 dark:border-yellow-600',
};

const textColors = {
    success: 'text-green-800 dark:text-green-200',
    error: 'text-red-800 dark:text-red-200',
    info: 'text-blue-800 dark:text-blue-200',
    achievement: 'text-yellow-800 dark:text-yellow-200',
}

export const Toast: React.FC<ToastProps> = ({ toast, onDismiss }) => {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      handleDismiss();
    }, toast.duration || 5000);

    return () => clearTimeout(timer);
  }, [toast]);
  
  const handleDismiss = () => {
    setIsExiting(true);
    setTimeout(() => onDismiss(toast.id), 300); // Wait for animation to finish
  }
  
  const toastType = toast.type in icons ? toast.type : 'info';

  return (
    <div
      className={`relative w-full max-w-sm rounded-lg shadow-lg border p-4 flex items-start gap-3 transition-all duration-300 transform ${bgColors[toastType]} ${isExiting ? 'animate-slide-out-to-top' : 'animate-slide-in-from-top'}`}
      role="alert"
    >
      <div className="flex-shrink-0">{icons[toastType]}</div>
      <div className={`flex-grow text-sm font-medium ${textColors[toastType]}`}>{toast.message}</div>
      <button
        onClick={handleDismiss}
        className="p-1 -m-1 rounded-full text-gray-400 hover:text-gray-600 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
        aria-label="Dismiss notification"
      >
        <CloseIcon className="h-4 w-4" />
      </button>
    </div>
  );
};

interface ToastContainerProps {
  toasts: ToastType[];
  onDismiss: (id: number) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onDismiss }) => {
  return (
    <div className="fixed top-4 right-4 z-50 space-y-3 w-full max-w-sm">
      {toasts.map(toast => (
        <Toast key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>
  );
};