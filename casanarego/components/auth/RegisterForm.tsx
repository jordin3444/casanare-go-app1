import React, { useState } from 'react';
import { UserRole, VehicleType, Customer, Driver, User } from '../../types';
import Input from '../common/Input';
import Button from '../common/Button';
import { useAppContext } from '../../context/AppContext';

const RegisterForm: React.FC = () => {
  const { setUsers, setCurrentUser } = useAppContext();
  const [role, setRole] = useState<UserRole>('CUSTOMER');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    const baseUserData = {
      id: `user-${Date.now()}`,
      fullName: data.fullName as string,
      idNumber: data.idNumber as string,
      email: data.email as string,
      phone: data.phone as string,
      whatsapp: data.whatsapp as string,
      address: data.address as string,
      profilePictureUrl: `https://picsum.photos/seed/${data.email}/200`,
      idPictureUrl: '#', // Placeholder for uploaded file
      isBlocked: false,
    };

    let newUser: User;

    if (role === 'CUSTOMER') {
      newUser = {
        ...baseUserData,
        role: 'CUSTOMER',
        verificationStatus: 'PENDING',
      };
    } else { // DRIVER
      newUser = {
        ...baseUserData,
        role: 'DRIVER',
        vehicleType: data.vehicleType as VehicleType,
        vehicleMake: data.vehicleMake as string,
        vehicleModel: data.vehicleModel as string,
        licensePlate: data.licensePlate as string,
        soatUrl: '#',
        techReviewUrl: '#',
        licenseUrl: '#',
        vehiclePictureUrl: `https://picsum.photos/seed/${data.licensePlate}/400/300`,
        isVerified: false,
        verificationStatus: 'PENDING',
        isActive: false,
        activeUntil: null,
        paymentMethods: ['NEQUI', 'DAVIPLATA', 'LITTIO', 'GLOBAL66'],
        ratings: [],
        isThrottled: false,
      };
    }

    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    alert('¡Registro exitoso! Tu cuenta está pendiente de verificación y has iniciado sesión.');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-2xl font-bold text-center text-white">Crear Cuenta</h2>
      
      <div className="flex border border-gray-600 rounded-lg p-1">
        <button type="button" onClick={() => setRole('CUSTOMER')} className={`w-1/2 py-2 rounded-md text-sm font-semibold ${role === 'CUSTOMER' ? 'bg-casanare-green text-white' : 'text-gray-300'}`}>Soy Cliente</button>
        <button type="button" onClick={() => setRole('DRIVER')} className={`w-1/2 py-2 rounded-md text-sm font-semibold ${role === 'DRIVER' ? 'bg-casanare-green text-white' : 'text-gray-300'}`}>Soy Conductor</button>
      </div>

      <Input label="Nombre Completo" id="fullName" name="fullName" required />
      <Input label="Cédula" id="idNumber" name="idNumber" required />
      <Input label="Correo Electrónico" id="email" name="email" type="email" required />
      <Input label="Teléfono" id="phone" name="phone" type="tel" required />
      <Input label="WhatsApp" id="whatsapp" name="whatsapp" type="tel" required />
      <Input label="Dirección de Residencia" id="address" name="address" required />
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">Foto de Perfil</label>
        <input type="file" className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-casanare-yellow file:text-casanare-dark hover:file:bg-yellow-300"/>
      </div>
       <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">Foto de Cédula (Ambos lados)</label>
        <input type="file" required className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-casanare-yellow file:text-casanare-dark hover:file:bg-yellow-300"/>
      </div>

      {role === 'DRIVER' && (
        <>
          <hr className="my-6 border-gray-600"/>
          <h3 className="text-lg font-bold text-white">Información del Vehículo</h3>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Tipo de Vehículo</label>
            <select name="vehicleType" required className="w-full px-3 py-2 border border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-casanare-yellow focus:border-casanare-yellow bg-gray-700 text-white">
              <option value="CAR">Carro</option>
              <option value="MOTORCYCLE">Moto</option>
            </select>
          </div>
          <Input label="Marca y Modelo" id="vehicleMake" name="vehicleMake" required placeholder="Ej: Renault Logan" />
          <Input label="Placas" id="licensePlate" name="licensePlate" required />
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">SOAT y Tecnomecánica</label>
             <input type="file" multiple className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-casanare-yellow file:text-casanare-dark hover:file:bg-yellow-300"/>
          </div>
           <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Licencia de Conducción</label>
             <input type="file" className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-casanare-yellow file:text-casanare-dark hover:file:bg-yellow-300"/>
          </div>
           <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Foto del Vehículo</label>
             <input type="file" className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-casanare-yellow file:text-casanare-dark hover:file:bg-yellow-300"/>
          </div>
        </>
      )}
      <div className="pt-4">
        <Button type="submit">Registrarme</Button>
      </div>
    </form>
  );
};

export default RegisterForm;