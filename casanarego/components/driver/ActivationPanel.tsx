import React, { useState, useMemo } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Driver, ActivationPayment, Notification, PaymentMethod } from '../../types';
import Button from '../common/Button';
import { DAILY_FEE, PAYMENT_METHOD_DETAILS } from '../../constants';

const ActivationPanel: React.FC = () => {
  const { currentUser, setUsers, activationPayments, setActivationPayments, setNotifications, setCurrentUser } = useAppContext();
  const driver = currentUser as Driver;

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('NEQUI');
  const [voucher, setVoucher] = useState<File | null>(null);

  const pendingPayment = useMemo(() => 
    activationPayments.find(p => p.driverId === driver.id && p.status === 'PENDING'),
    [activationPayments, driver.id]
  );

  const rejectedPayment = useMemo(() =>
    [...activationPayments]
      .filter(p => p.driverId === driver.id && p.status === 'REJECTED')
      .sort((a, b) => b.timestamp - a.timestamp)[0],
    [activationPayments, driver.id]
  );

  const handleSubmitRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!voucher) {
        alert("Por favor, sube una imagen del baucher.");
        return;
    }

    const newPaymentRequest: ActivationPayment = {
      id: `payment-${Date.now()}`,
      driverId: driver.id,
      amount: DAILY_FEE,
      timestamp: Date.now(),
      status: 'PENDING',
      paymentMethod,
      voucherUrl: URL.createObjectURL(voucher), // In a real app, this would be an upload URL
    };
    setActivationPayments(prev => [...prev, newPaymentRequest]);
    
    // Notify admin
    const newNotification: Notification = {
      id: `notif-${Date.now()}`,
      type: 'info',
      message: `Nuevo pago de cupo de ${driver.fullName} pendiente de verificación.`
    };
    setNotifications(prev => [...prev, newNotification]);
  };
  
  if (pendingPayment) {
    return (
       <div className="bg-casanare-dark text-white p-6 rounded-lg shadow-md text-center space-y-4">
        <h2 className="text-2xl font-bold text-blue-400">Solicitud Enviada</h2>
        <p className="text-gray-300">Hemos recibido tu comprobante de pago. Un administrador lo revisará pronto.</p>
        <p className="text-sm text-gray-500">Este proceso puede tardar unos minutos.</p>
      </div>
    );
  }

  return (
    <div className="bg-casanare-dark text-white p-6 rounded-lg shadow-md space-y-4">
      <h2 className="text-2xl font-bold text-white text-center">Activa tu cuenta</h2>
      
      {rejectedPayment && (
        <div className="bg-red-900/50 border-l-4 border-red-500 text-red-300 p-4 rounded-md">
          <p className="font-bold">Tu pago anterior fue rechazado</p>
          <p className="text-sm">Motivo: {rejectedPayment.rejectionReason}</p>
          <p className="text-sm mt-2">Por favor, inténtalo de nuevo.</p>
        </div>
      )}

      <p className="text-gray-300 text-center">Para empezar a recibir servicios, paga el cupo de 24 horas y sube el comprobante.</p>
      <div className="text-4xl font-extrabold text-casanare-green text-center">
        ${DAILY_FEE.toLocaleString('es-CO')} COP
      </div>
      
      <form onSubmit={handleSubmitRequest} className="space-y-4">
        <div>
          <label htmlFor="paymentMethod" className="block text-sm font-medium text-gray-300 mb-1">¿Por dónde pagaste?</label>
          <select 
            id="paymentMethod"
            value={paymentMethod}
            onChange={e => setPaymentMethod(e.target.value as PaymentMethod)}
            className="w-full px-3 py-2 border border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-casanare-yellow focus:border-casanare-yellow bg-gray-700 text-white"
          >
            {Object.entries(PAYMENT_METHOD_DETAILS).map(([key, value]) => (
                <option key={key} value={key}>{value.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="voucher" className="block text-sm font-medium text-gray-300 mb-1">Sube el baucher o comprobante</label>
           <input 
              type="file" 
              id="voucher"
              accept="image/*"
              onChange={e => e.target.files && setVoucher(e.target.files[0])}
              required
              className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-casanare-yellow file:text-casanare-dark hover:file:bg-yellow-300"
            />
        </div>
        <Button type="submit">
          Enviar para Verificación
        </Button>
      </form>
    </div>
  );
};

export default ActivationPanel;