
import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { Driver, Trip } from '../../types';

const Statistics: React.FC = () => {
    const { users, activationPayments, trips } = useAppContext();

    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay())).getTime();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).getTime();

    const activeDrivers = users.filter(u => u.role === 'DRIVER' && (u as Driver).isActive).length;

    const dailyEarnings = activationPayments
        .filter(p => p.status === 'APPROVED' && p.timestamp >= startOfToday)
        .reduce((sum, p) => sum + p.amount, 0);

    const weeklyEarnings = activationPayments
        .filter(p => p.status === 'APPROVED' && p.timestamp >= startOfWeek)
        .reduce((sum, p) => sum + p.amount, 0);
    
    const monthlyEarnings = activationPayments
        .filter(p => p.status === 'APPROVED' && p.timestamp >= startOfMonth)
        .reduce((sum, p) => sum + p.amount, 0);

    const driverDailyEarnings = trips
        .filter(t => t.status === 'COMPLETED' && t.completedAt && t.completedAt >= startOfToday)
        .reduce((acc, trip) => {
            if (trip.driverId) {
                acc[trip.driverId] = (acc[trip.driverId] || 0) + trip.fare;
            }
            return acc;
        }, {} as Record<string, number>);

    const getDriverName = (driverId: string) => users.find(u => u.id === driverId)?.fullName || 'N/A';

    // Fix: Changed JSX.Element to React.ReactNode to resolve TypeScript error.
    const StatCard: React.FC<{title: string, value: string, icon: React.ReactNode}> = ({title, value, icon}) => (
        <div className="bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-700 flex items-center space-x-4">
            <div className="bg-casanare-green/10 text-casanare-green p-3 rounded-full">{icon}</div>
            <div>
                <p className="text-sm text-gray-400">{title}</p>
                <p className="text-2xl font-bold">{value}</p>
            </div>
        </div>
    );

    return (
        <div className="space-y-6">
            <h2 className="text-xl font-bold">Estadísticas del Sistema</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <StatCard 
                    title="Conductores Activos Hoy"
                    value={activeDrivers.toString()}
                    icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.653-.124-1.282-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.653.124-1.282.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>}
                />
                 <StatCard 
                    title="Ganancias de Hoy"
                    value={`$${dailyEarnings.toLocaleString('es-CO')}`}
                    icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01M12 6v-1m0 1H9m3 0h3m-3 10v-1m0 1h3m-3 0H9m12-6a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
                />
                 <StatCard 
                    title="Ganancias Semanales"
                    value={`$${weeklyEarnings.toLocaleString('es-CO')}`}
                    icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>}
                />
                 <StatCard 
                    title="Ganancias Mensuales"
                    value={`$${monthlyEarnings.toLocaleString('es-CO')}`}
                    icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>}
                />
            </div>
            <div>
                 <h3 className="text-lg font-bold mb-2">Ganancias de Conductores (Hoy)</h3>
                 <div className="bg-gray-800 rounded-lg shadow-sm border border-gray-700 p-4">
                    {Object.keys(driverDailyEarnings).length === 0 ? (
                        <p className="text-gray-400">Ningún conductor ha completado viajes hoy.</p>
                    ) : (
                        <ul className="divide-y divide-gray-700">
                        {Object.entries(driverDailyEarnings).map(([driverId, earnings]) => (
                            <li key={driverId} className="py-2 flex justify-between items-center">
                                <span>{getDriverName(driverId)}</span>
                                <span className="font-bold">${earnings.toLocaleString('es-CO')}</span>
                            </li>
                        ))}
                        </ul>
                    )}
                 </div>
            </div>
        </div>
    );
};

export default Statistics;
