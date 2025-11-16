
import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Trip, Customer } from '../../types';
import Button from '../common/Button';
import Chat from '../common/Chat';
import { PAYMENT_METHOD_DETAILS } from '../../constants';

interface ActiveTripViewProps {
  trip: Trip;
}

const ActiveTripView: React.FC<ActiveTripViewProps> = ({ trip }) => {
  const { setTrips, users } = useAppContext();
  const customer = users.find(u => u.id === trip.customerId) as Customer;
  const isErrand = trip.serviceType === 'ERRAND';

  const [errandVoucher, setErrandVoucher] = useState<File | null>(null);
  const [errandCost, setErrandCost] = useState('');

  const handleUpdateStatus = (newStatus: 'PICKED_UP' | 'COMPLETED') => {
    const updates: Partial<Trip> = { status: newStatus };
    if (newStatus === 'PICKED_UP') updates.pickedUpAt = Date.now();
    if (newStatus === 'COMPLETED') updates.completedAt = Date.now();

    setTrips(prev => prev.map(t => t.id === trip.id ? { ...t, ...updates } : t));
  };
  
  const handleVoucherSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!errandVoucher || !errandCost) {
        alert("Debes subir el baucher y el costo total.");
        return;
    }
    setTrips(prev => prev.map(t => t.id === trip.id ? {
      ...t,
      status: 'AWAITING_PAYMENT_CONFIRMATION',
      errandVoucherUrl: URL.createObjectURL(errandVoucher),
      errandCost: parseFloat(errandCost)
    } : t));
  };
  
  const googleMapsUrl = isErrand 
    ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(trip.destinationAddress)}`
    : `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(trip.pickupAddress)}&destination=${encodeURIComponent(trip.destinationAddress)}`;

  return (
    <div className="space-y-4">
      <div className="bg-casanare-dark text-white p-4 rounded-lg shadow-md">
        <h2 className="text-xl font-bold text-white mb-2">Servicio en curso: {isErrand ? 'Domicilio' : 'Viaje'}</h2>
        <div className="flex items-center space-x-3">
          <img src={customer.profilePictureUrl} alt={customer.fullName} className="w-12 h-12 rounded-full" />
          <div>
            <p className="font-bold">{customer.fullName}</p>
            <p className="text-sm text-gray-400">{customer.phone}</p>
             {trip.selectedPaymentMethod && (
                <div className="mt-1 flex items-center space-x-1.5">
                    <p className="text-xs font-semibold text-gray-300">Paga con:</p>
                    <img 
                        src={PAYMENT_METHOD_DETAILS[trip.selectedPaymentMethod].icon}
                        alt={PAYMENT_METHOD_DETAILS[trip.selectedPaymentMethod].name}
                        className="w-5 h-5 rounded-sm object-contain"
                    />
                    <span className="text-xs text-gray-400">{PAYMENT_METHOD_DETAILS[trip.selectedPaymentMethod].name}</span>
                </div>
            )}
          </div>
        </div>
      </div>
      
      {isErrand && (trip.status === 'ACCEPTED' || trip.status === 'SHOPPING') && (
        <div className="bg-casanare-dark text-white p-4 rounded-lg shadow-md space-y-2 border-2 border-casanare-yellow">
          <h3 className="font-bold text-lg">Instrucciones del Domicilio</h3>
          <p className="bg-gray-800 p-2 rounded-md whitespace-pre-wrap">{trip.errandDetails}</p>
          <form onSubmit={handleVoucherSubmit} className="space-y-3 pt-2">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Costo Total de Productos</label>
              <input type="number" value={errandCost} onChange={e => setErrandCost(e.target.value)} placeholder="Ej: 25000" required className="w-full px-3 py-2 border border-gray-600 rounded-md bg-gray-700 text-white"/>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Subir Baucher de Compra</label>
              <input type="file" accept="image/*" onChange={e => e.target.files && setErrandVoucher(e.target.files[0])} required className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-casanare-yellow file:text-casanare-dark"/>
            </div>
            <Button type="submit">Enviar Baucher al Cliente</Button>
          </form>
        </div>
      )}

      {trip.status === 'AWAITING_PAYMENT_CONFIRMATION' && (
        <div className="bg-casanare-dark text-white p-4 rounded-lg shadow-md text-center">
          <p className="font-bold text-yellow-400">Esperando confirmación de pago del cliente...</p>
          <p className="text-sm text-gray-400">Recibirás una notificación para iniciar la entrega.</p>
        </div>
      )}

      <div className="bg-casanare-dark text-white p-4 rounded-lg shadow-md space-y-2">
        <div className="flex justify-between items-start">
            <div>
                <h3 className="font-bold">Ruta</h3>
                {isErrand ? (
                <p><strong>Entregar en:</strong> {trip.destinationAddress}</p>
                ) : (
                <>
                    <p><strong>Recoger en:</strong> {trip.pickupAddress}</p>
                    <p><strong>Destino:</strong> {trip.destinationAddress}</p>
                </>
                )}
            </div>
            <div className="text-right">
                <p className="text-sm text-gray-400">Tarifa Servicio</p>
                <p className="font-bold text-lg text-casanare-green">
                    {isErrand && trip.fare === 0 ? 
                        <span className="text-yellow-400">Calculando...</span> : 
                        `$${trip.fare.toLocaleString('es-CO')}`
                    }
                </p>
            </div>
        </div>
        <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="block w-full text-center bg-blue-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-600 transition mt-2">
          Dirigir en Google Maps
        </a>
      </div>
      
      <Chat trip={trip} />

      <div className="bg-casanare-dark p-4 rounded-lg shadow-md space-y-3">
        {!isErrand && trip.status === 'ACCEPTED' && (
          <Button onClick={() => handleUpdateStatus('PICKED_UP')}>
            Marcar como Recogido
          </Button>
        )}
        {trip.status === 'PICKED_UP' && (
          <Button onClick={() => handleUpdateStatus('COMPLETED')} variant='secondary'>
            {isErrand ? 'Domicilio Entregado y Pagado' : 'Servicio Completado y Pagado'}
          </Button>
        )}
      </div>
    </div>
  );
};

export default ActiveTripView;
