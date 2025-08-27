
import React, { useEffect } from 'react';
import { NotificationType } from '../types';
import { CheckIcon, XCircleIcon } from '../constants';

interface NotificationProps {
  notification: NotificationType | null;
  onClose: () => void;
}

export const Notification: React.FC<NotificationProps> = ({ notification, onClose }) => {
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => {
        onClose();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [notification, onClose]);

  if (!notification) return null;

  const baseClasses = "fixed bottom-5 right-5 z-50 p-4 rounded-lg shadow-lg flex items-center space-x-4 animate-slide-up";
  const typeClasses = {
    success: "bg-green-500 text-white",
    error: "bg-red-500 text-white",
    info: "bg-blue-500 text-white",
  };
  
  const Icon = notification.type === 'success' ? CheckIcon : XCircleIcon;

  return (
    <div className={`${baseClasses} ${typeClasses[notification.type]}`}>
      <Icon className="w-6 h-6" />
      <span>{notification.message}</span>
      <button onClick={onClose} className="text-white/80 hover:text-white">
        &times;
      </button>
    </div>
  );
};
