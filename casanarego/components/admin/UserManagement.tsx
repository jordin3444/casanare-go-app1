import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { User, Driver, Customer } from '../../types';

const UserDetailsModal: React.FC<{ user: Driver | Customer; onClose: () => void; onApprove: () => void; onReject: (reason: string) => void; }> = ({ user, onClose, onApprove, onReject }) => {
    const [isRejecting, setIsRejecting] = useState(false);
    const [rejectionReason, setRejectionReason] = useState('');

    const handleConfirmReject = () => {
        if (!rejectionReason.trim()) {
            alert('Debes especificar un motivo para el rechazo.');
            return;
        }
        onReject(rejectionReason);
    };

    const isDriver = user.role === 'DRIVER';

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 p-4">
            <div className="bg-casanare-dark text-white rounded-lg shadow-xl w-full max-w-lg max-h-full overflow-y-auto border border-gray-700">
                <div className="p-4 border-b border-gray-700">
                    <h3 className="text-xl font-bold">Revisar Verificación de {user.role === 'DRIVER' ? 'Conductor' : 'Cliente'}</h3>
                    <p>{user.fullName}</p>
                </div>
                <div className="p-4 space-y-4">
                    <p><strong>Cédula (Número):</strong> {user.idNumber}</p>
                    <p><strong>Email:</strong> {user.email}</p>
                    <div className="text-sm">
                        <p className="font-semibold mb-1">Documentos:</p>
                        <ul className="list-disc list-inside">
                           <li><a href={user.idPictureUrl} className="text-blue-400 hover:underline">Foto de Cédula</a></li>
                           {isDriver && 'licenseUrl' in user && (
                               <>
                                <li><a href={user.licenseUrl} className="text-blue-400 hover:underline">Licencia de Conducción</a></li>
                                <li><a href={user.soatUrl} className="text-blue-400 hover:underline">SOAT</a></li>
                                <li><a href={user.techReviewUrl} className="text-blue-400 hover:underline">Revisión Tecnomecánica</a></li>
                               </>
                           )}
                        </ul>
                    </div>

                    {isDriver && 'vehicleMake' in user && (
                        <>
                            <p><strong>Vehículo:</strong> {user.vehicleMake} {user.vehicleModel} ({user.licensePlate})</p>
                            <img src={user.vehiclePictureUrl} alt="Vehículo" className="rounded-md w-full" />
                        </>
                    )}

                    {isRejecting && (
                        <div className="space-y-2 pt-2 animate-fade-in">
                            <label htmlFor="rejectionReason" className="font-bold text-red-400">Motivo del Rechazo:</label>
                            <textarea
                                id="rejectionReason"
                                value={rejectionReason}
                                onChange={(e) => setRejectionReason(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-600 rounded-md bg-gray-700 text-white placeholder-gray-400"
                                rows={3}
                                placeholder="Ej: La foto de la cédula no es legible."
                            />
                        </div>
                    )}
                </div>
                <div className="p-4 bg-gray-800 flex justify-end space-x-2">
                    {isRejecting ? (
                        <>
                            <button onClick={() => setIsRejecting(false)} className="px-4 py-2 bg-gray-600 rounded-md text-sm hover:bg-gray-500">Cancelar</button>
                            <button onClick={handleConfirmReject} className="px-4 py-2 bg-red-600 text-white rounded-md text-sm hover:bg-red-500">Confirmar Rechazo</button>
                        </>
                    ) : (
                        <>
                            <button onClick={onClose} className="px-4 py-2 bg-gray-600 rounded-md text-sm hover:bg-gray-500">Cerrar</button>
                            <button onClick={() => setIsRejecting(true)} className="px-4 py-2 bg-red-600 text-white rounded-md text-sm hover:bg-red-500">Rechazar</button>
                            <button onClick={onApprove} className="px-4 py-2 bg-green-600 text-white rounded-md text-sm hover:bg-green-500">Aprobar</button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};


const UserManagement: React.FC = () => {
    const { users, setUsers } = useAppContext();
    const [reviewingUser, setReviewingUser] = useState<(Driver | Customer) | null>(null);

    const handleVerification = (user: Driver | Customer, status: 'APPROVED' | 'REJECTED', reason?: string) => {
        setUsers(prev => prev.map(u => {
            if (u.id === user.id) {
                alert(`${user.role === 'DRIVER' ? 'Conductor' : 'Cliente'} ${status === 'APPROVED' ? 'aprobado' : 'rechazado'}. Se notificará al correo.`);
                if (u.role === 'DRIVER') {
                     return { ...u, verificationStatus: status, isVerified: status === 'APPROVED', verificationRejectionReason: reason };
                }
                if (u.role === 'CUSTOMER') {
                     return { ...u, verificationStatus: status, verificationRejectionReason: reason };
                }
            }
            return u;
        }));
        setReviewingUser(null);
    };

    const handleBlockToggle = (userId: string) => {
        setUsers(prev => prev.map(u => {
            if (u.id === userId) {
                return { ...u, isBlocked: !u.isBlocked };
            }
            return u;
        }));
    };

    const getVerificationStatus = (user: User) => {
        if (user.role === 'DRIVER' || user.role === 'CUSTOMER') {
            return (user as Driver | Customer).verificationStatus;
        }
        return null;
    }

    return (
        <div className="space-y-4">
            <h2 className="text-xl font-bold">Gestión de Usuarios</h2>
            {users.filter(u => u.role !== 'ADMIN').map(user => {
                const verificationStatus = getVerificationStatus(user);
                return (
                <div key={user.id} className={`p-3 rounded-lg shadow-sm border transition-colors ${user.isBlocked ? 'bg-red-900/50 border-red-700' : 'bg-gray-800 border-gray-700'}`}>
                    <div className="flex justify-between items-start">
                        <div className="flex items-center space-x-3">
                            <img src={user.profilePictureUrl} alt={user.fullName} className="w-12 h-12 rounded-full"/>
                            <div>
                                <p className="font-bold flex items-center flex-wrap gap-2">
                                  <span>{user.fullName}</span>
                                  <span className="text-xs font-normal bg-gray-600 text-gray-300 px-2 py-0.5 rounded-full">{user.role}</span>
                                  {user.isBlocked && <span className="text-xs font-bold bg-red-500 text-white px-2 py-0.5 rounded-full">BLOQUEADO</span>}
                                </p>
                                <p className="text-sm text-gray-400">{user.email}</p>
                            </div>
                        </div>
                        <div className="flex flex-col items-end space-y-1">
                            {verificationStatus === 'PENDING' && (
                                <button
                                    onClick={() => setReviewingUser(user as Driver | Customer)}
                                    className="text-xs px-2 py-1 rounded bg-yellow-500 text-yellow-900 animate-pulse hover:bg-yellow-400"
                                >
                                    Revisar
                                </button>
                            )}
                             {verificationStatus === 'APPROVED' && (
                                <span className="text-xs px-2 py-1 rounded bg-green-900 text-green-300">Verificado</span>
                            )}
                            {verificationStatus === 'REJECTED' && (
                                <span className="text-xs px-2 py-1 rounded bg-red-900 text-red-300">Rechazado</span>
                            )}
                            <button onClick={() => handleBlockToggle(user.id)} className={`text-xs px-2 py-1 rounded font-bold ${user.isBlocked ? 'bg-green-600 text-white' : 'bg-red-600 text-white'}`}>
                                {user.isBlocked ? 'Desbloquear' : 'Bloquear'}
                            </button>
                        </div>
                    </div>
                </div>
                )
            })}
            {reviewingUser && 
                <UserDetailsModal 
                    user={reviewingUser} 
                    onClose={() => setReviewingUser(null)}
                    onApprove={() => handleVerification(reviewingUser, 'APPROVED')}
                    onReject={(reason) => handleVerification(reviewingUser, 'REJECTED', reason)}
                />
            }
        </div>
    );
};

export default UserManagement;