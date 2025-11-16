import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import Input from '../common/Input';
import Button from '../common/Button';

const LoginForm: React.FC = () => {
  const { users, setCurrentUser } = useAppContext();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (user) {
      if (user.isBlocked) {
        setError('Tu cuenta ha sido bloqueada. Contacta con el soporte.');
        return;
      }
      setCurrentUser(user);
    } else {
      setError('Usuario no encontrado. Revisa tu correo o regístrate.');
    }
  };

  return (
    <form onSubmit={handleLogin} className="space-y-6">
      <h2 className="text-2xl font-bold text-center text-white">Iniciar Sesión</h2>
      {error && <p className="text-red-500 text-sm text-center">{error}</p>}
      <Input
        label="Correo Electrónico"
        id="email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="tu@email.com"
        required
      />
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">Contraseña</label>
         <input type="password" placeholder="••••••••" disabled className="w-full px-3 py-2 border border-gray-600 rounded-md bg-gray-600 text-gray-400 cursor-not-allowed"/>
         <p className="text-xs text-gray-400 mt-1">La contraseña está deshabilitada en esta demo.</p>
      </div>
      <Button type="submit">
        Ingresar
      </Button>
    </form>
  );
};

export default LoginForm;