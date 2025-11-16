import React, { useState, useMemo } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Trip, User } from '../../types';

type HistoryFilter = 'day' | 'week' | 'month';

const DriverHistory: React.FC = () => {
    const { currentUser, trips, users } = useAppContext();
    const [filter, setFilter] = useState<HistoryFilter>('day');

    const filteredTrips = useMemo(() => {
        const now = new Date();
        const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
        const startOfWeek = new Date(startOfToday - (now.getDay() === 0 ? 6 : now.getDay() - 1) * 24 * 60 * 60 * 1000).getTime();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).getTime();

        return trips.filter(trip => {
            if (trip.driverId !== currentUser?.id || trip.status !== 'COMPLETED' || !trip.completedAt) {
                return false;
            }
            switch (filter) {
                case 'day': return trip.completedAt >= startOfToday;
                case 'week': return trip.completedAt >= startOfWeek;
                case 'month': return trip.completedAt >= startOfMonth;
                default: return false;
            }
        });
    }, [trips, currentUser?.id, filter]);

    const totalEarnings = useMemo(() => {
        return filteredTrips.reduce((sum, trip) => sum + trip.fare, 0);
    }, [filteredTrips]);

    const getCustomerName = (customerId: string) => {
        return users.find(u => u.id === customerId)?.fullName || 'Cliente Desconocido';
    };
    
    const FilterButton: React.FC<{
        label: string;
        isActive: boolean;
        onClick: () => void;
    }> = ({ label, isActive, onClick }) => (
        <button
            onClick={onClick}
            className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${
                isActive ? 'bg-casanare-green text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
        >
            {label}
        </button>
    );

    return (
        <div className="space-y-4 animate-fade-in">
            <h2 className="text-2xl font-bold text-white">Historial y Ganancias</h2>
            
            <div className="flex space-x-2 bg-casanare-dark p-2 rounded-lg">
                <FilterButton label="Hoy" isActive={filter === 'day'} onClick={() => setFilter('day')} />
                <FilterButton label="Semana" isActive={filter === 'week'} onClick={() => setFilter('week')} />
                <FilterButton label="Mes" isActive={filter === 'month'} onClick={() => setFilter('month')} />
            </div>

            <div className="bg-casanare-dark text-white p-4 rounded-lg shadow-md text-center">
                <p className="text-gray-400">Ganancias Totales ({filter})</p>
                <p className="text-3xl font-bold text-casanare-green">${totalEarnings.toLocaleString('es-CO')}</p>
            </div>

            <div className="space-y-3">
                <h3 className="text-lg font-bold text-white">Servicios Completados</h3>
                {filteredTrips.length === 0 ? (
                    <div className="bg-casanare-dark text-white p-6 rounded-lg shadow-md text-center text-gray-400">
                        <p>No has completado servicios en este período.</p>
                    </div>
                ) : (
                    filteredTrips.sort((a,b) => b.completedAt! - a.completedAt!).map(trip => (
                        <div key={trip.id} className="bg-casanare-dark text-white p-3 rounded-lg shadow-md">
                            <div className="flex justify-between items-center">
                                <div>
                                    <p className="font-semibold">Cliente: {getCustomerName(trip.customerId)}</p>
                                    <p className="text-xs text-gray-400">{new Date(trip.completedAt!).toLocaleString()}</p>
                                </div>
                                <p className="font-bold text-casanare-green">${trip.fare.toLocaleString('es-CO')}</p>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default DriverHistory;