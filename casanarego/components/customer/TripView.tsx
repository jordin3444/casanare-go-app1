
import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { Trip, Driver, PaymentMethod, Complaint, ComplaintReason } from '../../types';
import Button from '../common/Button';
import Chat from '../common/Chat';
import { PAYMENT_METHOD_DETAILS, FARES } from '../../constants';

interface TripViewProps {
  trip: Trip;
}

const TripView: React.FC<TripViewProps> = ({ trip }) => {
  const { users, setTrips, currentUser, setComplaints } = useAppContext();
  const driver = users.find(u => u.id === trip.driverId) as Driver | undefined;
  
  const isErrand = trip.serviceType === 'ERRAND';

  const handleCancel = () => {
    if (isErrand && trip.status !== 'SEARCHING') {
      alert("Los domicilios no se pueden cancelar una vez un conductor ha aceptado.");
      return;
    }
    if (trip.status !== 'PICKED_UP' && trip.status !== 'COMPLETED') {
        setTrips(prev => prev.map(t => t.id === trip.id ? { ...t, status: 'CANCELLED' } : t));
    }
  };

  const handleSelectPaymentMethod = (method: PaymentMethod) => {
    setTrips(prev => prev.map(t => t.id === trip.id ? { ...t, selectedPaymentMethod: method } : t));
  };

  const handleInTripComplaint = (reason: ComplaintReason) => {
    if (reason === 'EMERGENCY') {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const newComplaint: Complaint = {
            id: `comp-${Date.now()}`,
            tripId: trip.id,
            customerId: currentUser!.id,
            driverId: trip.driverId!,
            reason,
            timestamp: Date.now(),
            emergencyLocation: { lat: latitude, lng: longitude }
          };
          setComplaints(prev => [...prev, newComplaint]);
          alert(`Se ha enviado una ALERTA DE EMERGENCIA al administrador con tu ubicación.`);
        },
        (error) => {
          console.error("Error getting location", error);
          alert("No se pudo obtener tu ubicación. La alerta se enviará sin ella.");
          const newComplaint: Complaint = {
             id: `comp-${Date.now()}`,
            tripId: trip.id,
            customerId: currentUser!.id,
            driverId: trip.driverId!,
            reason,
            timestamp: Date.now()
          };
          setComplaints(prev => [...prev, newComplaint]);
        }
      );
    } else {
      setTrips(prev => prev.map(t => t.id === trip.id ? { ...t, pendingComplaintReason: reason } : t));
      alert(`Tu problema ha sido registrado. Podrás dar más detalles al finalizar el viaje.`);
    }
  };
  
  const handleConfirmErrandPayment = () => {
    // Simulate getting driver's current location (e.g., from the store)
    const simulatedDriverLocation = { lat: 5.334, lng: -72.395 }; // Example: Exito Yopal

    // Calculate fare for the delivery service based on trip type
    // The calculation itself remains random for this demo, but is conceptually
    // based on the distance from simulatedDriverLocation to destinationAddress.
    const minFare = trip.tripType === 'INTRA_MUNICIPAL' ? FARES.INTRA_MUNICIPAL_MIN : FARES.INTER_MUNICIPAL_MIN;
    const maxFare = trip.tripType === 'INTRA_MUNICIPAL' ? FARES.INTRA_MUNICIPAL_MAX : FARES.INTER_MUNICIPAL_MAX;
    const newFare = Math.floor(Math.random() * (maxFare - minFare + 1)) + minFare;

    setTrips(prev => prev.map(t => t.id === trip.id ? { 
        ...t, 
        status: 'PICKED_UP',
        fare: newFare,
        driverCurrentLocation: simulatedDriverLocation
      } : t));
  }

  const getDriverRating = (driver?: Driver): string => {
    if (!driver || driver.ratings.length === 0) return "Nuevo";
    const avg = driver.ratings.reduce((sum, r) => sum + r.score, 0) / driver.ratings.length;
    return avg.toFixed(1);
  }
  
  const getStatusMessage = () => {
    switch (trip.status) {
        case 'SEARCHING': return { text: "Buscando un conductor...", color: "text-blue-400" };
        case 'ACCEPTED': return { text: isErrand ? `Tu conductor va a comprar tus productos.` : `Tu conductor está en camino.`, color: "text-casanare-green" };
        case 'SHOPPING': return { text: `Tu conductor está comprando...`, color: "text-yellow-400" };
        case 'AWAITING_PAYMENT_CONFIRMATION': return { text: `Confirma el pago de los productos.`, color: "text-yellow-400" };
        case 'PICKED_UP': return { text: isErrand ? `Tu domicilio está en camino.` : "Viaje en curso.", color: "text-casanare-green" };
        case 'COMPLETED': return { text: "Servicio completado. Gracias.", color: "text-gray-300" };
        default: return { text: "Estado desconocido", color: "text-gray-500" };
    }
  }
  const statusInfo = getStatusMessage();

  return (
    <div className="space-y-4">
      <div className="bg-casanare-dark p-4 rounded-lg shadow-md text-center">
        <h3 className={`text-xl font-bold ${statusInfo.color}`}>{statusInfo.text}</h3>
        {trip.status === 'SEARCHING' && <div className="animate-pulse mt-2 text-gray-400">...</div>}
      </div>

      {isErrand && trip.status === 'AWAITING_PAYMENT_CONFIRMATION' && (
        <div className="bg-casanare-dark p-4 rounded-lg shadow-md text-white border-2 border-casanare-yellow">
          <h4 className="font-bold text-center text-lg mb-2">Comprobante de Compra</h4>
          <img src={trip.errandVoucherUrl} alt="Comprobante" className="rounded-md w-full max-w-sm mx-auto mb-2"/>
          <p className="text-2xl font-bold text-center text-casanare-green">
              Total Productos: ${trip.errandCost?.toLocaleString('es-CO')}
          </p>
          <p className="text-sm text-center text-gray-400 mb-4">Por favor, transfiere este valor al conductor y confirma para que pueda llevarte tu domicilio.</p>
          <Button onClick={handleConfirmErrandPayment}>
            Ya pagué los productos
          </Button>
        </div>
      )}

      {driver && (
        <div className="bg-casanare-dark p-4 rounded-lg shadow-md space-y-3 animate-fade-in text-white">
          <div className="flex items-center space-x-4">
            <img src={driver.profilePictureUrl} alt={driver.fullName} className="w-20 h-20 rounded-full object-cover" />
            <div>
              <h4 className="text-lg font-bold">{driver.fullName}</h4>
              <div className="flex items-center">
                  <p className="text-sm text-gray-400">{driver.vehicleType === 'CAR' ? 'Carro' : 'Moto'} • {driver.licensePlate}</p>
                   <div className="ml-2 flex items-center bg-casanare-yellow px-2 py-0.5 rounded-full">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-casanare-dark mr-1" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="text-sm font-bold text-casanare-dark">{getDriverRating(driver)}</span>
                   </div>
              </div>
              <p className="text-sm text-gray-500">{driver.vehicleMake} {driver.vehicleModel}</p>
            </div>
          </div>
          <div className="text-sm space-y-1">
            <p><strong>Celular:</strong> <a href={`tel:${driver.phone}`} className="text-casanare-green">{driver.phone}</a></p>
            <p><strong>WhatsApp:</strong> <a href={`https://wa.me/${driver.whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-casanare-green">{driver.whatsapp}</a></p>
          </div>
          <div>
            <h5 className="font-bold mb-2">Pagar el servicio con:</h5>
            <div className="flex space-x-2">
              {driver.paymentMethods.map(method => (
                <img 
                  key={method} 
                  src={PAYMENT_METHOD_DETAILS[method].icon} 
                  alt={PAYMENT_METHOD_DETAILS[method].name} 
                  onClick={() => handleSelectPaymentMethod(method)}
                  className={`w-10 h-10 rounded-md object-contain border-2 cursor-pointer transition-transform transform hover:scale-110 ${trip.selectedPaymentMethod === method ? 'border-casanare-yellow scale-110' : 'border-transparent'}`} 
                />
              ))}
            </div>
          </div>
        </div>
      )}
      
      <div className="bg-casanare-dark p-4 rounded-lg shadow-md text-white">
        <h4 className="font-bold mb-2">Detalles del Servicio</h4>
        {isErrand ? (
            <p><strong>Entrega en:</strong> {trip.destinationAddress}</p>
        ) : (
            <>
                <p><strong>Desde:</strong> {trip.pickupAddress}</p>
                <p><strong>Hasta:</strong> {trip.destinationAddress}</p>
            </>
        )}
        <p className="text-xl font-bold mt-2">
            Tarifa Servicio: {isErrand && trip.fare === 0 ? 
                <span className="text-yellow-400">Pendiente de cálculo</span> :
                `$${trip.fare.toLocaleString('es-CO')}`
            }
        </p>
      </div>
      
      {trip.status === 'PICKED_UP' && (
        <div className="bg-casanare-dark p-4 rounded-lg shadow-md text-white">
          <h4 className="font-bold mb-2">Ayuda Durante el Viaje</h4>
          <div className="space-y-2">
            <button onClick={() => handleInTripComplaint('OVERCHARGED')} className="w-full text-left text-sm p-2 bg-gray-700 rounded-md hover:bg-gray-600">Cobro incorrecto del servicio</button>
            <button onClick={() => handleInTripComplaint('DISRESPECTFUL')} className="w-full text-left text-sm p-2 bg-gray-700 rounded-md hover:bg-gray-600">Conductor irrespetuoso</button>
            <button onClick={() => handleInTripComplaint('EMERGENCY')} className="w-full text-left text-sm p-2 bg-red-800 rounded-md hover:bg-red-700 font-bold">⚠️ Emergencia / Pedir Ayuda</button>
          </div>
        </div>
      )}

      {driver && <Chat trip={trip} />}
      
      {(trip.status === 'SEARCHING' || trip.status === 'ACCEPTED') && (
        <Button onClick={handleCancel} variant="danger" disabled={isErrand && trip.status !== 'SEARCHING'}>
          Cancelar Servicio
        </Button>
      )}
    </div>
  );
};

export default TripView;