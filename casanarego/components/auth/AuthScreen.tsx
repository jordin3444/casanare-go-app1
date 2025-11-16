import React, { useState } from 'react';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';

const AuthScreen: React.FC = () => {
  const [isRegistering, setIsRegistering] = useState(false);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-teal-600 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-casanare-yellow mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          <h1 className="text-4xl font-extrabold text-white mt-2">CasanareGo</h1>
          <p className="text-casanare-yellow">Tu viaje, a tu manera.</p>
        </div>

        <div className="bg-casanare-dark rounded-xl shadow-2xl p-6 sm:p-8">
          {isRegistering ? <RegisterForm /> : <LoginForm />}

          <div className="mt-6 text-center">
            <button
              onClick={() => setIsRegistering(!isRegistering)}
              className="text-sm font-medium text-casanare-yellow hover:underline"
            >
              {isRegistering
                ? '¿Ya tienes una cuenta? Inicia Sesión'
                : '¿No tienes cuenta? Regístrate'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthScreen;