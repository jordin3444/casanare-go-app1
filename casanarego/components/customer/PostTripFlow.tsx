import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Trip, ComplaintReason, Complaint, Driver } from '../../types';
import Button from '../common/Button';

interface PostTripFlowProps {
  trip: Trip;
  onComplete: () => void;
}

const PostTripFlow: React.FC<PostTripFlowProps> = ({ trip, onComplete }) => {
    const { setTrips, setUsers, setComplaints, users } = useAppContext();
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [step, setStep] = useState<'rating' | 'complaint' | 'complaint_details'>('rating');
    const [complaintDetails, setComplaintDetails] = useState('');

    const driver = users.find(u => u.id === trip.driverId) as Driver;

    const handleRatingSubmit = () => {
        if (rating === 0) {
            alert("Por favor, selecciona una calificación de 1 a 5 estrellas.");
            return;
        }
        
        setTrips(prev => prev.map(t => t.id === trip.id ? { ...t, rating } : t));
        setUsers(prev => prev.map(u => {
            if (u.id === trip.driverId) {
                const d = u as Driver;
                return { ...d, ratings: [...d.ratings, { tripId: trip.id, score: rating }] };
            }
            return u;
        }));

        if (trip.pendingComplaintReason) {
             setStep('complaint_details');
        } else {
            setStep('complaint');
        }
    };

    const handleComplaintSubmit = (reason: ComplaintReason, details?: string) => {
        const newComplaint: Complaint = {
            id: `comp-${Date.now()}`,
            tripId: trip.id,
            customerId: trip.customerId,
            driverId: trip.driverId!,
            reason,
            timestamp: Date.now(),
            details
        };
        setComplaints(prev => [...prev, newComplaint]);
        alert("Tu queja ha sido registrada. Un administrador la revisará.");
        onComplete();
    };

    if (step === 'rating') {
        return (
            <div className="bg-casanare-dark text-white p-6 rounded-lg shadow-md text-center space-y-4">
                <h2 className="text-2xl font-bold text-white">¿Cómo estuvo tu servicio?</h2>
                <p className="text-gray-300">Por favor, califica tu experiencia con <strong>{driver?.fullName || 'el conductor'}</strong>.</p>
                <div className="flex justify-center items-center text-4xl text-gray-600">
                    {[1, 2, 3, 4, 5].map(star => (
                        <button 
                            key={star}
                            onMouseEnter={() => setHoverRating(star)}
                            onMouseLeave={() => setHoverRating(0)}
                            onClick={() => setRating(star)}
                            className={`transition-colors ${(hoverRating || rating) >= star ? 'text-casanare-yellow' : ''}`}
                        >
                            ★
                        </button>
                    ))}
                </div>
                <Button onClick={handleRatingSubmit} disabled={rating === 0}>
                   Enviar Calificación
                </Button>
            </div>
        );
    }
    
    if (step === 'complaint_details') {
         return (
             <div className="bg-casanare-dark text-white p-6 rounded-lg shadow-md text-center space-y-4">
                <h2 className="text-xl font-bold text-white">Detalla tu problema</h2>
                <p className="text-sm text-gray-400">
                    Reportaste un problema de: <span className="font-bold">{trip.pendingComplaintReason}</span>. 
                    Por favor, danos más detalles.
                </p>
                <textarea 
                    value={complaintDetails}
                    onChange={e => setComplaintDetails(e.target.value)}
                    rows={4}
                    placeholder={trip.pendingComplaintReason === 'OVERCHARGED' ? 'Ej: La tarifa era $8.000 y me cobró $10.000' : 'Describe lo que sucedió...'}
                    className="w-full px-3 py-2 border border-gray-600 rounded-md bg-gray-700 text-white placeholder-gray-400"
                />
                 <Button onClick={() => handleComplaintSubmit(trip.pendingComplaintReason!, complaintDetails)}>
                   Enviar Queja
                </Button>
            </div>
        );
    }

    if (step === 'complaint') {
        const COMPLAINT_OPTIONS: { reason: ComplaintReason; label: string }[] = [
            { reason: 'OVERCHARGED', label: 'Cobró más de lo debido' },
            { reason: 'DISRESPECTFUL', label: 'Fue irrespetuoso' },
        ];
        return (
             <div className="bg-casanare-dark text-white p-6 rounded-lg shadow-md text-center space-y-4">
                <h2 className="text-xl font-bold text-white">¿Tuviste algún problema?</h2>
                <p className="text-sm text-gray-400">Tu retroalimentación es importante. Si todo estuvo bien, puedes omitir este paso.</p>
                <div className="space-y-2">
                    {COMPLAINT_OPTIONS.map(({reason, label}) => (
                         <button 
                            key={reason}
                            onClick={() => { setTrips(prev => prev.map(t => t.id === trip.id ? {...t, pendingComplaintReason: reason} : t)); setStep('complaint_details'); }}
                            className='w-full text-left p-3 rounded-md border transition bg-gray-700 border-gray-600 hover:bg-gray-600'
                        >
                            {label}
                        </button>
                    ))}
                </div>
                 <Button onClick={onComplete} variant="secondary">
                   Finalizar y volver al inicio
                </Button>
            </div>
        )
    }

    return null;
};

export default PostTripFlow;