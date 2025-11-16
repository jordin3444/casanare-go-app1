import React, { useEffect } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Notification } from '../../types';

const NotificationManager: React.FC = () => {
  const { notifications, setNotifications, currentUser } = useAppContext();

  useEffect(() => {
    if (notifications.length > 0) {
      const timer = setTimeout(() => {
        setNotifications(prev => prev.slice(1));
      }, 5000); // Notification disappears after 5 seconds
      return () => clearTimeout(timer);
    }
  }, [notifications, setNotifications]);

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };
  
  // Only show notifications to admins
  if (currentUser?.role !== 'ADMIN' || notifications.length === 0) {
    return null;
  }
  
  const getNotificationStyles = (type: Notification['type']) => {
    switch (type) {
        case 'success':
            return { border: 'border-casanare-green', iconColor: 'text-casanare-green' };
        case 'info':
            return { border: 'border-blue-500', iconColor: 'text-blue-500' };
        case 'error':
             return { border: 'border-red-500', iconColor: 'text-red-500' };
        default:
            return { border: 'border-gray-500', iconColor: 'text-gray-500' };
    }
  }

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2 w-full max-w-sm">
      {notifications.map(notification => {
        const styles = getNotificationStyles(notification.type);
        return (
            <div 
            key={notification.id} 
            className={`bg-white p-4 rounded-lg shadow-lg border-l-4 ${styles.border} animate-fade-in-right flex items-start justify-between`}
            >
            <div className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${styles.iconColor} mr-3`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-sm font-medium text-gray-800">{notification.message}</p>
            </div>
            <button onClick={() => removeNotification(notification.id)} className="text-gray-400 hover:text-gray-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
            </div>
        )
      })}
       <style>{`
        @keyframes fade-in-right {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-fade-in-right {
          animation: fade-in-right 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default NotificationManager;