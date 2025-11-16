import React, { useState, useMemo } from 'react';
import { AppProvider } from './context/AppContext';
import AuthScreen from './components/auth/AuthScreen';
import CustomerDashboard from './components/customer/CustomerDashboard';
import DriverDashboard from './components/driver/DriverDashboard';
import AdminDashboard from './components/admin/AdminDashboard';
import NotificationManager from './components/common/NotificationManager';
import { MOCK_USERS, MOCK_TRIPS, MOCK_ACTIVATION_PAYMENTS, MOCK_COMPLAINTS } from './services/mockApi';
import { Trip, User, ActivationPayment, Notification, Complaint } from './types';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  // FIX: Use lazy initialization to create a fresh copy of the mock data,
  // preventing potential state update issues related to object references.
  const [users, setUsers] = useState<User[]>(() => [...MOCK_USERS]);
  const [trips, setTrips] = useState<Trip[]>(() => [...MOCK_TRIPS]);
  const [activationPayments, setActivationPayments] = useState<ActivationPayment[]>(() => [...MOCK_ACTIVATION_PAYMENTS]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [complaints, setComplaints] = useState<Complaint[]>(() => [...MOCK_COMPLAINTS]);

  const contextValue = useMemo(() => ({
    currentUser,
    setCurrentUser,
    users,
    setUsers,
    trips,
    setTrips,
    activationPayments,
    setActivationPayments,
    notifications,
    setNotifications,
    complaints,
    setComplaints,
  }), [currentUser, users, trips, activationPayments, notifications, complaints]);

  const renderContent = () => {
    if (!currentUser) {
      return <AuthScreen />;
    }
    switch (currentUser.role) {
      case 'CUSTOMER':
        return <CustomerDashboard />;
      case 'DRIVER':
        return <DriverDashboard />;
      case 'ADMIN':
        return <AdminDashboard />;
      default:
        return <AuthScreen />;
    }
  };

  return (
    <AppProvider value={contextValue}>
      <NotificationManager />
      <div className="min-h-screen text-casanare-dark font-sans">
        <div className="container mx-auto max-w-lg p-0 h-screen overflow-y-auto shadow-2xl bg-teal-600">
          {renderContent()}
        </div>
      </div>
    </AppProvider>
  );
};

export default App;