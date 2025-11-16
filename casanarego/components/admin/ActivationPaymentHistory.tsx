
import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { ActivationPayment, Driver } from '../../types';
import { ACTIVE_DURATION_MS } from '../../constants';

type HistoryTab = 'pending' | 'history';

const ActivationPaymentHistory: React.FC = () => {
    const { activationPayments, setActivationPayments, users, setUsers, setNotifications } = useAppContext();
    const [activeTab, setActiveTab] = useState<HistoryTab>('pending');

    const getDriverName = (driverId: string): string => {
        const driver = users.find(u => u.id === driverId);
        return driver?.fullName || 'Conductor Desconocido';
    };

    const handleApprove = (paymentId: string) => {
        const payment = activationPayments.find(p => p.id === paymentId);
        if (!payment) return;

        setActivationPayments(prev => prev.map(p => p.id === paymentId ? { ...p, status: 'APPROVED' } : p));
        
        const now = Date.now();
        setUsers(prev => prev.map(u => {
            if (u.id === payment.driverId) {
                return { ...u, isActive: true, activeUntil: now + ACTIVE_DURATION_MS } as Driver;
            }
            return u;
        }));

        // Notify driver
        alert(`¡El pago de ${getDriverName(payment.driverId)} ha sido aprobado!`);
    };

    const handleReject = (paymentId: string) => {
        const reason = window.prompt("Por favor, ingresa el motivo del rechazo:");
        if (!reason) return;
        
        const payment = activationPayments.find(p => p.id === paymentId);
        if (!payment) return;

        setActivationPayments(prev => prev.map(p => 
            p.id === paymentId 
            ? { ...p, status: 'REJECTED', rejectionReason: reason } 
            : p
        ));
         // Notify driver
        alert(`¡El pago de ${getDriverName(payment.driverId)} ha sido rechazado! Motivo: ${reason}`);
    };

    const pendingPayments = activationPayments.filter(p => p.status === 'PENDING').sort((a,b) => b.timestamp - a.timestamp);
    const historyPayments = activationPayments.filter(p => p.status !== 'PENDING').sort((a,b) => b.timestamp - a.timestamp);

    const renderPending = () => (
        <div className="space-y-4">
             {pendingPayments.length === 0 ? (
                <p className="text-gray-400 text-center py-4">No hay solicitudes de activación pendientes.</p>
            ) : (
                pendingPayments.map(payment => (
                <div key={payment.id} className="bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-700">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                        <div>
                            <p className="font-bold">{getDriverName(payment.driverId)}</p>
                            <p className="text-sm text-gray-400">{new Date(payment.timestamp).toLocaleString()}</p>
                            <p className="text-sm">Método: <span className="font-semibold">{payment.paymentMethod}</span></p>
                            <p className="text-lg font-bold text-casanare-green">${payment.amount.toLocaleString('es-CO')}</p>
                        </div>
                        <div className="flex justify-center">
                            <a href={payment.voucherUrl} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                               <img src={payment.voucherUrl} alt="Baucher" className="max-h-24 rounded-md border border-gray-600 cursor-pointer hover:opacity-80 transition"/>
                            </a>
                        </div>
                        <div className="flex flex-col space-y-2">
                            <button onClick={() => handleApprove(payment.id)} className="bg-green-600 text-white px-3 py-2 rounded-md hover:bg-green-500 text-sm font-semibold">Aprobar</button>
                            <button onClick={() => handleReject(payment.id)} className="bg-red-600 text-white px-3 py-2 rounded-md hover:bg-red-500 text-sm font-semibold">Rechazar</button>
                        </div>
                    </div>
                </div>
                ))
             )}
        </div>
    );

    const renderHistory = () => (
        <div className="bg-gray-800 rounded-lg shadow-sm border border-gray-700 overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-300">
                <thead className="text-xs text-gray-400 uppercase bg-gray-700">
                    <tr>
                        <th scope="col" className="px-6 py-3">Fecha</th>
                        <th scope="col" className="px-6 py-3">Conductor</th>
                        <th scope="col" className="px-6 py-3">Monto</th>
                        <th scope="col" className="px-6 py-3">Estado</th>
                    </tr>
                </thead>
                <tbody>
                    {historyPayments.map(payment => (
                        <tr key={payment.id} className="border-b border-gray-700 hover:bg-gray-700/50">
                            <td className="px-6 py-4">{new Date(payment.timestamp).toLocaleDateString()}</td>
                            <td className="px-6 py-4 font-medium">{getDriverName(payment.driverId)}</td>
                            <td className="px-6 py-4 font-semibold">${payment.amount.toLocaleString('es-CO')}</td>
                            <td className="px-6 py-4">
                                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                                    payment.status === 'APPROVED' ? 'bg-green-900 text-green-300' : 'bg-red-900 text-red-300'
                                }`}>
                                    {payment.status === 'APPROVED' ? 'Aprobado' : 'Rechazado'}
                                </span>
                                {payment.rejectionReason && <p className="text-xs text-red-400 mt-1">Motivo: {payment.rejectionReason}</p>}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );


    return (
        <div>
            <h2 className="text-xl font-bold mb-4">Gestión de Pagos de Cupo</h2>
            <div className="mb-4 border-b border-gray-700">
                 <nav className="flex space-x-4">
                    <button onClick={() => setActiveTab('pending')} className={`py-2 px-4 text-sm font-medium ${activeTab === 'pending' ? 'border-b-2 border-casanare-green text-casanare-green' : 'text-gray-400'}`}>
                        Pendientes ({pendingPayments.length})
                    </button>
                    <button onClick={() => setActiveTab('history')} className={`py-2 px-4 text-sm font-medium ${activeTab === 'history' ? 'border-b-2 border-casanare-green text-casanare-green' : 'text-gray-400'}`}>
                        Historial
                    </button>
                 </nav>
            </div>
            {activeTab === 'pending' ? renderPending() : renderHistory()}
        </div>
    );
};

export default ActivationPaymentHistory;
