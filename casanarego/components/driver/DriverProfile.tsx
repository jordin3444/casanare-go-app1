import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Driver, User } from '../../types';
import Button from '../common/Button';

// Helper components moved outside to prevent re-rendering issues
const FormRow: React.FC<{label: string, children: React.ReactNode}> = ({label, children}) => (
    <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">{label}</label>
        {children}
    </div>
);

const ReadOnlyField: React.FC<{value: string}> = ({value}) => (
     <div className="w-full px-3 py-2 border border-gray-600 rounded-md bg-gray-800 text-gray-400">{value}</div>
);

const EditableField: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
     <input className="w-full px-3 py-2 border border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-casanare-yellow focus:border-casanare-yellow bg-gray-700 text-white placeholder-gray-400" {...props} />
);

const PasswordField: React.FC<React.InputHTMLAttributes<HTMLInputElement> & {isVisible: boolean; onToggleVisibility: () => void;}> = ({ isVisible, onToggleVisibility, ...props }) => (
    <div className="relative">
        <input 
            className="w-full px-3 py-2 border border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-casanare-yellow focus:border-casanare-yellow bg-gray-700 text-white placeholder-gray-400"
            {...props}
            type={isVisible ? 'text' : 'password'}
        />
        <button type="button" onClick={onToggleVisibility} className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-400 hover:text-white">
            {isVisible ? ( <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" /></svg> ) : ( <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg> )}
        </button>
    </div>
);


const DriverProfile: React.FC = () => {
    const { currentUser, setCurrentUser, setUsers } = useAppContext();
    const driver = currentUser as Driver;

    const [formData, setFormData] = useState({
        phone: driver?.phone || '',
        whatsapp: driver?.whatsapp || '',
        password: '',
        confirmPassword: '',
    });
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] = useState(false);

    if (!driver) return null;

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (formData.password && formData.password !== formData.confirmPassword) {
            alert("Las contraseñas no coinciden.");
            return;
        }

        const updatedUser: Driver = {
            ...driver,
            phone: formData.phone,
            whatsapp: formData.whatsapp,
            ...(formData.password && { password: formData.password }),
        };

        setCurrentUser(updatedUser);
        setUsers(prev => prev.map(u => u.id === driver.id ? updatedUser : u));
        
        alert("¡Perfil actualizado con éxito!");
        if (formData.password) {
            setFormData(prev => ({...prev, password: '', confirmPassword: ''}));
        }
    };
    
    return (
        <div className="bg-casanare-dark text-white p-6 rounded-lg shadow-md space-y-6 animate-fade-in">
            <div className="flex flex-col items-center space-y-2">
                <img src={driver.profilePictureUrl} alt="Perfil" className="w-24 h-24 rounded-full object-cover ring-4 ring-casanare-yellow" />
                <label htmlFor="profile-pic-upload" className="text-sm text-casanare-green font-semibold cursor-pointer hover:underline">
                    Cambiar foto
                </label>
                <input id="profile-pic-upload" type="file" className="hidden" accept="image/*" />
                <h2 className="text-2xl font-bold text-white">{driver.fullName}</h2>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-lg font-bold border-b border-gray-600 pb-2">Datos Editables</h3>
                <FormRow label="Teléfono"><EditableField name="phone" value={formData.phone} onChange={handleInputChange} /></FormRow>
                <FormRow label="WhatsApp"><EditableField name="whatsapp" value={formData.whatsapp} onChange={handleInputChange} /></FormRow>
                
                <h3 className="text-lg font-bold border-b border-gray-600 pb-2 pt-4">Cambiar Contraseña</h3>
                <FormRow label="Nueva Contraseña">
                    <PasswordField 
                        name="password" 
                        value={formData.password} 
                        onChange={handleInputChange} 
                        placeholder="Dejar en blanco para no cambiar"
                        isVisible={isPasswordVisible}
                        onToggleVisibility={() => setIsPasswordVisible(!isPasswordVisible)}
                    />
                </FormRow>
                <FormRow label="Confirmar Nueva Contraseña">
                    <PasswordField
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        placeholder="Repetir nueva contraseña"
                        isVisible={isConfirmPasswordVisible}
                        onToggleVisibility={() => setIsConfirmPasswordVisible(!isConfirmPasswordVisible)}
                    />
                </FormRow>

                <div className="pt-4">
                    <h3 className="text-lg font-bold border-b border-gray-600 pb-2">Información Fija</h3>
                    <div className="space-y-4 pt-2">
                        <FormRow label="Nombre Completo"><ReadOnlyField value={driver.fullName} /></FormRow>
                        <FormRow label="Cédula"><ReadOnlyField value={driver.idNumber} /></FormRow>
                        <FormRow label="Vehículo"><ReadOnlyField value={`${driver.vehicleMake} ${driver.vehicleModel}`} /></FormRow>
                        <FormRow label="Placa"><ReadOnlyField value={driver.licensePlate} /></FormRow>
                    </div>
                </div>

                <div className="pt-2">
                    <Button type="submit">Guardar Cambios</Button>
                </div>
            </form>
        </div>
    );
};

export default DriverProfile;