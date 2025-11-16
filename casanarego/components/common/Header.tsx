
import React from 'react';
import { useAppContext } from '../../context/AppContext';

interface HeaderProps {
  title: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => {
  const { setCurrentUser } = useAppContext();

  return (
    <header className="bg-casanare-green text-white p-4 shadow-md sticky top-0 z-10 flex justify-between items-center">
        <div className="flex items-center space-x-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-casanare-yellow" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <h1 className="text-2xl font-bold">{title}</h1>
        </div>
      <button onClick={() => setCurrentUser(null)} className="text-sm font-semibold hover:text-casanare-yellow transition">
        Cerrar Sesión
      </button>
    </header>
  );
};

export default Header;
