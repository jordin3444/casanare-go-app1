import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { ComplaintReason } from '../../types';

const COMPLAINT_REASONS_MAP: Record<ComplaintReason, string> = {
    OVERCHARGED: "Cobró más de lo que marcó la aplicación",
    DISRESPECTFUL: "Irrespetuoso",
    EMERGENCY: "Urgencia / Llamar a la policía",
    INCOMPLETE_ROUTE: "No me llevó al destino indicado"
};

const Complaints: React.FC = () => {
    const { complaints, users, setUsers } = useAppContext();

    const getUserName = (userId: string) => users.find(u => u.id === userId)?.fullName || 'N/A';

    const handleBlockDriver = (driverId: string) => {
        if (window.confirm('¿Estás seguro de que quieres bloquear a este conductor basado en esta queja?')) {
            setUsers(prev => prev.map(u => u.id === driverId ? { ...u, isBlocked: true } : u));
            alert('Conductor bloqueado. Se le notificará.');
        }
    };
    
    const sortedComplaints = [...complaints].sort((a, b) => {
        if (a.reason === 'EMERGENCY' && b.reason !== 'EMERGENCY') return -1;
        if (b.reason === 'EMERGENCY' && a.reason !== 'EMERGENCY') return 1;
        return b.timestamp - a.timestamp;
    });

    return (
        <div className="space-y-4">
            <h2 className="text-xl font-bold">Quejas y Reclamos</h2>
            {sortedComplaints.length === 0 ? (
                <p className="text-gray-400">No hay quejas registradas.</p>
            ) : (
                sortedComplaints.map(complaint => (
                    <div key={complaint.id} className={`bg-gray-800 p-4 rounded-lg shadow-sm border ${complaint.reason === 'EMERGENCY' ? 'border-red-500' : 'border-gray-700'}`}>
                        <div className="flex justify-between items-start gap-4">
                           <div className="flex-1">
                             <p className={`font-bold text-lg ${complaint.reason === 'EMERGENCY' ? 'text-red-500 animate-pulse' : 'text-white'}`}>
                                {COMPLAINT_REASONS_MAP[complaint.reason]}
                             </p>
                             <p className="text-sm text-gray-400 mt-1">
                                <strong>Cliente:</strong> {getUserName(complaint.customerId)}
                             </p>
                             <p className="text-sm text-gray-400">
                                <strong>Conductor:</strong> {getUserName(complaint.driverId)}
                             </p>
                             <p className="text-xs text-gray-500">
                                Fecha: {new Date(complaint.timestamp).toLocaleString()}
                             </p>
                             {complaint.details && (
                                <p className="text-sm mt-2 bg-gray-700 p-2 rounded-md"><strong>Detalles:</strong> {complaint.details}</p>
                             )}
                           </div>
                            <div className="flex flex-col space-y-2 items-end">
                                {complaint.reason === 'EMERGENCY' && complaint.emergencyLocation && (
                                    <a 
                                        href={`https://www.google.com/maps?q=${complaint.emergencyLocation.lat},${complaint.emergencyLocation.lng}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="bg-blue-600 text-white px-3 py-1 rounded-md text-sm font-semibold hover:bg-blue-500 text-center"
                                    >
                                        Ver Ubicación
                                    </a>
                                )}
                                <button 
                                    onClick={() => handleBlockDriver(complaint.driverId)}
                                    className="bg-red-600 text-white px-3 py-1 rounded-md text-sm font-semibold hover:bg-red-500"
                                >
                                    Bloquear Conductor
                                </button>
                            </div>
                        </div>
                    </div>
                ))
            )}
        </div>
    );
};

export default Complaints;