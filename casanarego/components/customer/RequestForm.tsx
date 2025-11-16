
import React, { useState, useEffect } from 'react';
import { useAppContext } from '../../context/AppContext';
import { ServiceType, Trip, TripType, Driver } from '../../types';
import Button from '../common/Button';
import { FARES } from '../../constants';

interface RequestFormProps {
    favoriteDriver: Driver | null;
    onClearFavoriteDriver: () => void;
}

const RequestForm: React.FC<RequestFormProps> = ({ favoriteDriver, onClearFavoriteDriver }) => {
    const { currentUser, setTrips } = useAppContext();
    const [pickupAddress, setPickupAddress] = useState('Calle 10 # 5-5, Yopal');
    const [destinationAddress, setDestinationAddress] = useState('Centro Comercial Gran Plaza Alcaraván');
    const [serviceType, setServiceType] = useState<ServiceType>('TRIP');
    const [tripType, setTripType] = useState<TripType>('INTRA_MUNICIPAL');
    const [errandDetails, setErrandDetails] = useState('');

    useEffect(() => {
        if (!favoriteDriver) {
           // You might want to reset fields here if needed
        }
    }, [favoriteDriver]);

    const handleRequest = () => {
        if (!currentUser) return;
        if (serviceType === 'ERRAND' && !errandDetails.trim()) {
            alert("Por favor, detalla tu domicilio.");
            return;
        }

        const minFare = tripType === 'INTRA_MUNICIPAL' ? FARES.INTRA_MUNICIPAL_MIN : FARES.INTER_MUNICIPAL_MIN;
        const maxFare = tripType === 'INTRA_MUNICIPAL' ? FARES.INTRA_MUNICIPAL_MAX : FARES.INTER_MUNICIPAL_MAX;
        
        // For errands, fare is calculated after purchase. For others, it's calculated now.
        const fare = serviceType === 'ERRAND' 
            ? 0 
            : Math.floor(Math.random() * (maxFare - minFare + 1)) + minFare;

        const newTrip: Trip = {
            id: `trip-${Date.now()}`,
            customerId: currentUser.id,
            driverId: favoriteDriver ? favoriteDriver.id : null,
            serviceType,
            tripType,
            pickupAddress: serviceType === 'ERRAND' ? 'VARIOUS_STORES' : pickupAddress,
            destinationAddress,
            fare,
            status: favoriteDriver ? 'ACCEPTED' : 'SEARCHING',
            createdAt: Date.now(),
            acceptedAt: favoriteDriver ? Date.now() : undefined,
            chat: [],
            ...(serviceType === 'ERRAND' && { errandDetails }),
        };
        setTrips(prev => [...prev, newTrip]);
        if (favoriteDriver) {
            onClearFavoriteDriver();
        }
    };

    return (
        <div className="bg-casanare-dark p-6 rounded-lg shadow-md space-y-4 animate-fade-in text-white">
            
            {favoriteDriver ? (
                <div className="bg-green-900/50 p-3 rounded-md text-center">
                    <p className="font-bold">Solicitud directa para:</p>
                    <p className="text-casanare-green">{favoriteDriver.fullName}</p>
                </div>
            ) : (
                <h2 className="text-2xl font-bold text-white">Solicitar un servicio</h2>
            )}

            <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Tipo de servicio</label>
                <select 
                    value={serviceType} 
                    onChange={e => setServiceType(e.target.value as ServiceType)}
                    className="w-full px-3 py-2 border border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-casanare-yellow focus:border-casanare-yellow bg-gray-700 text-white"
                >
                    <option value="TRIP">Viaje (expreso)</option>
                    <option value="DELIVERY">Envío de productos</option>
                    <option value="ERRAND">Domicilio</option>
                </select>
            </div>
            
            {serviceType === 'ERRAND' ? (
                 <>
                    <div className="space-y-1">
                        <label htmlFor="destination" className="block text-sm font-medium text-gray-300">¿A dónde lo llevamos?</label>
                        <input id="destination" value={destinationAddress} onChange={e => setDestinationAddress(e.target.value)} className="w-full px-3 py-2 border border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-casanare-yellow focus:border-casanare-yellow bg-gray-700 text-white placeholder-gray-400" />
                    </div>
                     <div className="space-y-1">
                        <label htmlFor="errandDetails" className="block text-sm font-medium text-gray-300">¿Qué necesitas y de dónde?</label>
                        <textarea 
                            id="errandDetails" 
                            value={errandDetails} 
                            onChange={e => setErrandDetails(e.target.value)} 
                            rows={4}
                            placeholder="Ej: 1 libra de arroz de la tienda 'La Esquina', 2 litros de leche del D1..."
                            className="w-full px-3 py-2 border border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-casanare-yellow focus:border-casanare-yellow bg-gray-700 text-white placeholder-gray-400"
                        />
                    </div>
                 </>
            ) : (
                <>
                    <div className="space-y-1">
                        <label htmlFor="pickup" className="block text-sm font-medium text-gray-300">Dirección de recogida</label>
                        <input id="pickup" value={pickupAddress} onChange={e => setPickupAddress(e.target.value)} className="w-full px-3 py-2 border border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-casanare-yellow focus:border-casanare-yellow bg-gray-700 text-white placeholder-gray-400" />
                    </div>
                     <div className="space-y-1">
                        <label htmlFor="destination" className="block text-sm font-medium text-gray-300">Dirección de destino</label>
                        <input id="destination" value={destinationAddress} onChange={e => setDestinationAddress(e.target.value)} className="w-full px-3 py-2 border border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-casanare-yellow focus:border-casanare-yellow bg-gray-700 text-white placeholder-gray-400" />
                    </div>
                </>
            )}


             <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Tipo de viaje (distancia)</label>
                <select 
                    value={tripType} 
                    onChange={e => setTripType(e.target.value as TripType)}
                    className="w-full px-3 py-2 border border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-casanare-yellow focus:border-casanare-yellow bg-gray-700 text-white"
                >
                    <option value="INTRA_MUNICIPAL">Dentro del mismo municipio</option>
                    <option value="INTER_MUNICIPAL">A otro municipio</option>
                </select>
            </div>

            <div className="pt-2">
                <Button onClick={handleRequest}>
                    {favoriteDriver ? `Solicitar a ${favoriteDriver.fullName.split(' ')[0]}` : 'Buscar Conductor'}
                </Button>
            </div>
        </div>
    );
};

export default RequestForm;
