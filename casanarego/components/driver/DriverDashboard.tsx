import React, { useState, useEffect } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Trip, Driver } from '../../types';
import Header from '../common/Header';
import ActivationPanel from './ActivationPanel';
import ServiceRequestView from './ServiceRequestView';
import ActiveTripView from './ActiveTripView';
import VerificationNotice from './VerificationNotice';
import DriverNav from './DriverNav';
import DriverProfile from './DriverProfile';
import DriverHistory from './DriverHistory';

export type DriverView = 'services' | 'history' | 'profile';

const DriverDashboard: React.FC = () => {
    const { currentUser, trips, setUsers } = useAppContext();
    const [activeTrip, setActiveTrip] = useState<Trip | null>(null);
    const [pendingRequest, setPendingRequest] = useState<Trip | null>(null);
    const [currentView, setCurrentView] = useState<DriverView>('services');
    
    const driver = currentUser as Driver;

    useEffect(() => {
        if (driver.isActive && driver.activeUntil && Date.now() > driver.activeUntil) {
             setUsers(prev => prev.map(u => u.id === driver.id ? {...u, isActive: false} : u));
        }

        const accepted = trips.find(t => t.driverId === driver.id && (t.status === 'ACCEPTED' || t.status === 'PICKED_UP' || t.status === 'AWAITING_PAYMENT_CONFIRMATION' || t.status === 'SHOPPING'));
        if (accepted) {
            setActiveTrip(accepted);
            setPendingRequest(null);
            return;
        } else {
            setActiveTrip(null);
        }

        if (driver.isActive && driver.verificationStatus === 'APPROVED') {
            // Prioritize direct requests
            const directRequest = trips.find(t => t.status === 'SEARCHING' && t.driverId === driver.id);
            if(directRequest) {
                setPendingRequest(directRequest);
                return;
            }
            // Look for general requests if no direct ones
            const generalRequest = trips.find(t => t.status === 'SEARCHING' && !t.driverId);
            setPendingRequest(generalRequest || null);
        } else {
            setPendingRequest(null);
        }

    }, [trips, driver, driver.id, driver.isActive, driver.verificationStatus, setUsers]);


    const renderMainContent = () => {
        if (driver.verificationStatus !== 'APPROVED') {
             return <VerificationNotice driver={driver} />
        }
        if (!driver.isActive) {
            return <ActivationPanel />;
        }
        if (activeTrip) {
            return <ActiveTripView trip={activeTrip} />;
        }
        if (pendingRequest) {
            return <ServiceRequestView trip={pendingRequest} />;
        }

        // If no active/pending trip, show navigable dashboard
        switch(currentView) {
            case 'history':
                return <DriverHistory />;
            case 'profile':
                return <DriverProfile />;
            case 'services':
            default:
                 return (
                    <div className="p-4 text-center text-gray-400">
                        <h3 className="text-xl font-semibold text-white">Esperando servicios...</h3>
                        <p>Recibirás una notificación cuando haya una nueva solicitud.</p>
                    </div>
                );
        }
    };

    const showNav = driver.verificationStatus === 'APPROVED' && driver.isActive && !activeTrip && !pendingRequest;

    return (
        <div className="flex flex-col h-full">
            <Header title="Conductor" />
            <main className="flex-grow p-4 overflow-y-auto">
                {renderMainContent()}
            </main>
            {showNav && <DriverNav activeView={currentView} setActiveView={setCurrentView} />}
        </div>
    );
};

export default DriverDashboard;