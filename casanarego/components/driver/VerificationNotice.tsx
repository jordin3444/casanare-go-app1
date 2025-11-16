import React from 'react';
import { Driver } from '../../types';
import Button from '../common/Button';
import { useAppContext } from '../../context/AppContext';

interface VerificationNoticeProps {
    driver: Driver;
}

const VerificationNotice: React.FC<VerificationNoticeProps> = ({ driver }) => {
    const { setUsers } = useAppContext();

    const handleReSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setUsers(prev => prev.map(u => u.id === driver.id ? {...u, verificationStatus: 'PENDING', verificationRejectionReason: undefined} : u));
        alert('Tus documentos han sido enviados de nuevo para revisión.');
    }

    if (driver.verificationStatus === 'PENDING') {
        return (
            <div className="bg-casanare-dark text-white p-6 rounded-lg shadow-md text-center space-y-4">
                <h2 className="text-2xl font-bold text-blue-400">Cuenta en Revisión</h2>
                <p className="text-gray-300">Hemos recibido tus documentos y los estamos verificando.</p>
                <p className="text-sm text-gray-500">Te notificaremos por correo cuando tu cuenta sea aprobada. Este proceso puede tardar hasta 24 horas.</p>
            </div>
        );
    }

    if (driver.verificationStatus === 'REJECTED') {
        return (
            <div className="bg-casanare-dark text-white p-6 rounded-lg shadow-md space-y-4">
                <h2 className="text-2xl font-bold text-red-500 text-center">Verificación Rechazada</h2>
                 <div className="bg-red-900/50 border-l-4 border-red-500 text-red-300 p-4 rounded-md">
                    <p className="font-bold">Motivo del Rechazo:</p>
                    <p>{driver.verificationRejectionReason || "No se especificó un motivo."}</p>
                </div>
                <p className="text-gray-300">Por favor, corrige los problemas y vuelve a subir tus documentos.</p>
                
                <form onSubmit={handleReSubmit} className="space-y-3">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Documentos (SOAT, Tecno, etc.)</label>
                        <input type="file" multiple required className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-casanare-yellow file:text-casanare-dark hover:file:bg-yellow-300"/>
                    </div>
                    <Button type="submit">
                        Volver a Enviar Documentación
                    </Button>
                </form>
            </div>
        );
    }

    return null;
};

export default VerificationNotice;