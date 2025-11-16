
import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { Driver } from '../../types';

const DriverRatings: React.FC = () => {
    const { users, setUsers } = useAppContext();
    const drivers = users.filter(u => u.role === 'DRIVER') as Driver[];

    const getAverageRating = (driver: Driver) => {
        if (driver.ratings.length === 0) return 0;
        const sum = driver.ratings.reduce((acc, r) => acc + r.score, 0);
        return sum / driver.ratings.length;
    };

    const handleThrottleToggle = (driverId: string) => {
        setUsers(prev => prev.map(u => {
            if (u.id === driverId) {
                const driver = u as Driver;
                return { ...driver, isThrottled: !driver.isThrottled };
            }
            return u;
        }));
    };
    
    const sortedDrivers = [...drivers].sort((a, b) => getAverageRating(a) - getAverageRating(b));

    return (
        <div className="space-y-4">
            <h2 className="text-xl font-bold">Calificaciones de Conductores</h2>
            <div className="bg-gray-800 rounded-lg shadow-sm border border-gray-700 overflow-hidden">
                <table className="w-full text-sm text-left">
                    <thead className="bg-gray-700 text-xs uppercase text-gray-400">
                        <tr>
                            <th className="px-4 py-3">Conductor</th>
                            <th className="px-4 py-3 text-center">Calificación Promedio</th>
                            <th className="px-4 py-3 text-center">Viajes Calificados</th>
                            <th className="px-4 py-3">Acción</th>
                        </tr>
                    </thead>
                    <tbody className="text-gray-300">
                        {sortedDrivers.map(driver => {
                            const avgRating = getAverageRating(driver);
                            return (
                                <tr key={driver.id} className="border-t border-gray-700 hover:bg-gray-700/50">
                                    <td className="px-4 py-3 font-medium">{driver.fullName}</td>
                                    <td className="px-4 py-3 text-center font-bold">
                                        <span className={`px-2 py-1 rounded-full text-white ${avgRating >= 4 ? 'bg-green-500' : avgRating >= 2 ? 'bg-yellow-500' : 'bg-red-500'}`}>
                                            {avgRating.toFixed(2)} ★
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-center">{driver.ratings.length}</td>
                                    <td className="px-4 py-3">
                                        <button 
                                            onClick={() => handleThrottleToggle(driver.id)}
                                            className={`px-3 py-1 text-xs font-semibold rounded-full ${driver.isThrottled ? 'bg-red-600 text-white' : 'bg-gray-600 text-gray-300'}`}
                                        >
                                            {driver.isThrottled ? 'Servicios Limitados' : 'Limitar Servicios'}
                                        </button>
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DriverRatings;
