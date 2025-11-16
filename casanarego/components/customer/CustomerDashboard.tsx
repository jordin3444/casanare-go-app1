import React, { useState, useEffect } from 'react';
import { useAppContext } from '../../context/AppContext';
import Header from '../common/Header';
import RequestForm from './RequestForm';
import TripView from './TripView';
import PostTripFlow from './PostTripFlow';
import Profile from './Profile';
import CustomerTripHistory from './CustomerTripHistory';
import CustomerNav from './CustomerNav';
import { Trip, Driver } from '../../types';

type CustomerView = 'request' | 'history' | 'profile';

const CustomerDashboard: React.FC = () => {
  const { currentUser, trips, setTrips, users } = useAppContext();
  const [activeTrip, setActiveTrip] = useState<Trip | null>(null);
  const [completedTrip, setCompletedTrip] = useState<Trip | null>(null);
  const [currentView, setCurrentView] = useState<CustomerView>('request');
  const [favoriteDriverForRequest, setFavoriteDriverForRequest] = useState<Driver | null>(null);

  useEffect(() => {
    const ongoingTrip = trips.find(t => 
      t.customerId === currentUser?.id && 
      (t.status === 'SEARCHING' || t.status === 'ACCEPTED' || t.status === 'PICKED_UP' || t.status === 'AWAITING_PAYMENT_CONFIRMATION' || t.status === 'SHOPPING')
    );
    setActiveTrip(ongoingTrip || null);

    if (!ongoingTrip) {
        const lastCompleted = trips.find(t => 
            t.customerId === currentUser?.id && 
            t.status === 'COMPLETED' && 
            t.rating === undefined
        );
        setCompletedTrip(lastCompleted || null);
    } else {
        setCompletedTrip(null);
    }
    
    if (ongoingTrip && ongoingTrip.status === 'SEARCHING' && !ongoingTrip.driverId) {
      const timeout = setTimeout(() => {
        const availableDrivers = users.filter(u => u.role === 'DRIVER' && (u as Driver).isActive && !(u as Driver).isThrottled) as Driver[];
        if (availableDrivers.length > 0) {
          const driver = availableDrivers[Math.floor(Math.random() * availableDrivers.length)];
          setTrips(prev => prev.map(t => 
            t.id === ongoingTrip.id 
            ? { ...t, status: 'ACCEPTED', driverId: driver.id, acceptedAt: Date.now() } 
            : t
          ));
        }
      }, 5000);
      return () => clearTimeout(timeout);
    }

  }, [trips, currentUser?.id, users, setTrips]);

  const handleFlowComplete = () => {
    setCompletedTrip(null);
    setCurrentView('request');
  };

  const handleSelectFavoriteDriver = (driver: Driver) => {
    setFavoriteDriverForRequest(driver);
    setCurrentView('request');
  }

  const renderMainContent = () => {
    switch (currentView) {
        case 'request': return <RequestForm favoriteDriver={favoriteDriverForRequest} onClearFavoriteDriver={() => setFavoriteDriverForRequest(null)} />;
        case 'history': return <CustomerTripHistory onSelectFavorite={handleSelectFavoriteDriver} />;
        case 'profile': return <Profile />;
    }
  }

  const renderContent = () => {
    if (activeTrip) {
      return <TripView trip={activeTrip} />;
    }
    if (completedTrip) {
        return <PostTripFlow trip={completedTrip} onComplete={handleFlowComplete} />;
    }
    return renderMainContent();
  }

  return (
    <div className="flex flex-col h-full">
      <Header title="Cliente" />
      <main className="flex-grow p-4 overflow-y-auto">
        {renderContent()}
      </main>
      { !activeTrip && !completedTrip && <CustomerNav activeView={currentView} setActiveView={setCurrentView} /> }
    </div>
  );
};

export default CustomerDashboard;