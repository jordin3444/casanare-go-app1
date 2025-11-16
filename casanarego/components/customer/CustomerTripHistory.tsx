import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { Trip, Driver, ServiceType } from '../../types';
import Button from '../common/Button';

interface CustomerTripHistoryProps {
    onSelectFavorite: (driver: Driver) => void;
}

const serviceDetails: Record<ServiceType, { title: string; icon: React.ReactNode }> = {
    TRIP: { 
        title: 'Viaje Expreso', 
        icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-casanare-yellow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg> 
    },
    DELIVERY: { 
        title: 'Envío de Productos', 
        icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-casanare-yellow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
    },
    ERRAND: { 
        title: 'Domicilio', 
        icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-casanare-yellow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
    }
};

const CustomerTripHistory: React.FC<CustomerTripHistoryProps> = ({ onSelectFavorite }) => {
    const { currentUser, trips, users } = useAppContext();

    const getDriver = (driverId: string | null): Driver | undefined => {
        if (!driverId) return undefined;
        return users.find(u => u.id === driverId && u.role === 'DRIVER') as Driver | undefined;
    };

    const handleRequestAgain = (driver: Driver) => {
        if (!currentUser) return;
        onSelectFavorite(driver);
    };

    const userTrips = trips.filter(t => t.customerId === currentUser?.id && t.status === 'COMPLETED').sort((a,b) => b.completedAt! - a.completedAt!);

    return (
        <div className="space-y-4 animate-fade-in">
             <h2 className="text-2xl font-bold text-white">Mi Historial de Viajes</h2>
            {userTrips.length === 0 ? (
                <div className="bg-casanare-dark text-white p-6 rounded-lg shadow-md text-center text-gray-400">
                    <p>Aún no has realizado ningún viaje.</p>
                </div>
            ) : (
                userTrips.map(trip => {
                    const driver = getDriver(trip.driverId);
                    const details = serviceDetails[trip.serviceType];
                    return (
                        <div key={trip.id} className="bg-casanare-dark text-white p-4 rounded-lg shadow-md space-y-3">
                            <div className="flex justify-between items-start">
                                <div className="flex items-center space-x-3">
                                    {details.icon}
                                    <div>
                                        <p className="font-bold">{details.title}</p>
                                        <p className="text-xs text-gray-400">{new Date(trip.completedAt!).toLocaleString()}</p>
                                    </div>
                                </div>
                                <p className="text-xl font-bold text-casanare-green">${trip.fare.toLocaleString('es-CO')}</p>
                            </div>
                            
                            <div className="text-sm border-t border-gray-700 pt-3">
                                {trip.serviceType === 'ERRAND' ? (
                                    <>
                                        <p><strong>Entrega en:</strong> {trip.destinationAddress}</p>
                                        <p className="truncate text-gray-400"><strong>Pedido:</strong> {trip.errandDetails}</p>
                                    </>
                                ) : (
                                    <>
                                        <p><strong>Desde:</strong> {trip.pickupAddress}</p>
                                        <p><strong>Hasta:</strong> {trip.destinationAddress}</p>
                                    </>
                                )}
                            </div>

                           {driver && (
                             <div className="border-t border-gray-700 pt-3 flex justify-between items-center">
                                <div className="flex items-center space-x-2">
                                    <img src={driver.profilePictureUrl} alt={driver.fullName} className="w-10 h-10 rounded-full" />
                                    <div>
                                        <p className="font-semibold">{driver.fullName}</p>
                                        <p className="text-xs text-gray-500">{driver.licensePlate}</p>
                                    </div>
                                </div>
                                <Button onClick={() => handleRequestAgain(driver)} className="w-auto px-3 py-1 text-sm">
                                    Pedir de Nuevo
                                </Button>
                             </div>
                           )}
                        </div>
                    );
                })
            )}
        </div>
    );
};

export default CustomerTripHistory;
