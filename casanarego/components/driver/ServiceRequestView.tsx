
import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { Trip, Customer } from '../../types';
import Button from '../common/Button';

interface ServiceRequestViewProps {
  trip: Trip;
}

const ServiceRequestView: React.FC<ServiceRequestViewProps> = ({ trip }) => {
    const { currentUser, setTrips, users } = useAppContext();
    const customer = users.find(u => u.id === trip.customerId) as Customer;

    const handleAccept = () => {
        setTrips(prev => prev.map(t => 
            t.id === trip.id 
                ? { ...t, status: 'ACCEPTED', driverId: currentUser!.id, acceptedAt: Date.now() } 
                : t
        ));
    };

    const handleDecline = () => {
        // In a real app, this would re-assign to another driver. Here we just remove it for this driver.
        // For simplicity, we can just reset the trip to searching, but without a driver.
         setTrips(prev => prev.map(t => 
            t.id === trip.id 
                ? { ...t, driverId: null } // A bit of a hack for demo
                : t
        ));
    };

    if (!customer) return <p>Cargando datos del cliente...</p>;

    return (
        <div className="bg-casanare-dark text-white p-6 rounded-lg shadow-lg animate-fade-in border-4 border-casanare-yellow">
            <h2 className="text-2xl font-bold text-center text-white mb-4">¡Nuevo Servicio!</h2>
            
            <div className="flex items-center space-x-4 mb-4">
                <img src={customer.profilePictureUrl} alt={customer.fullName} className="w-16 h-16 rounded-full object-cover"/>
                <div>
                    <h3 className="text-lg font-bold">{customer.fullName}</h3>
                    <p className="text-sm text-gray-400">{customer.phone} / {customer.whatsapp}</p>
                </div>
            </div>

            <div className="space-y-2 text-sm">
                <p><strong>Desde:</strong> {trip.pickupAddress}</p>
                <p><strong>Hasta:</strong> {trip.destinationAddress}</p>
            </div>
            
            <p className="text-2xl font-bold text-casanare-green text-center my-4">
                Tarifa: ${trip.fare.toLocaleString('es-CO')}
            </p>

            <div className="flex space-x-4 mt-6">
                <Button onClick={handleDecline} variant="danger">Rechazar</Button>
                <Button onClick={handleAccept} variant="primary">Aceptar</Button>
            </div>
        </div>
    );
};

export default ServiceRequestView;