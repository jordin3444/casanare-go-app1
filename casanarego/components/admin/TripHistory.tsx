
import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { Trip, User } from '../../types';

const TripHistory: React.FC = () => {
    const { trips, users } = useAppContext();

    const getUserName = (userId: string | null): string => {
        if (!userId) return 'N/A';
        const user = users.find(u => u.id === userId);
        return user?.fullName || 'Desconocido';
    };

    const completedTrips = trips.filter(t => t.status === 'COMPLETED' || t.status === 'CANCELLED').sort((a,b) => (b.completedAt || b.createdAt) - (a.completedAt || a.createdAt));

    return (
        <div className="space-y-4">
            <h2 className="text-xl font-bold">Historial de Viajes</h2>
            {completedTrips.length === 0 ? (
                <p className="text-gray-400">No hay viajes completados o cancelados.</p>
            ) : (
                completedTrips.map(trip => (
                    <div key={trip.id} className="bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-700">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className={`font-bold ${trip.status === 'CANCELLED' ? 'text-red-500' : 'text-white'}`}>
                                    Servicio {trip.status === 'COMPLETED' ? 'Completado' : 'Cancelado'}
                                </p>
                                <p className="text-xs text-gray-500">{new Date(trip.completedAt || trip.createdAt).toLocaleString()}</p>
                                <p className="text-sm mt-2"><strong>Cliente:</strong> {getUserName(trip.customerId)}</p>
                                <p className="text-sm"><strong>Conductor:</strong> {getUserName(trip.driverId)}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-lg font-bold text-casanare-green">${trip.fare.toLocaleString('es-CO')}</p>
                                <p className="text-xs text-gray-400 capitalize">{trip.serviceType.toLowerCase()}</p>
                            </div>
                        </div>
                        <div className="text-xs mt-2 text-gray-400 border-t border-gray-700 pt-2">
                             <p><strong>De:</strong> {trip.pickupAddress}</p>
                             <p><strong>A:</strong> {trip.destinationAddress}</p>
                        </div>
                    </div>
                ))
            )}
        </div>
    );
};

export default TripHistory;
