import React from 'react';
import { DriverView } from './DriverDashboard';

interface DriverNavProps {
  activeView: DriverView;
  setActiveView: (view: DriverView) => void;
}

const NavButton: React.FC<{
  label: string;
  isActive: boolean;
  onClick: () => void;
  icon: React.ReactNode;
}> = ({ label, isActive, onClick, icon }) => (
  <button
    onClick={onClick}
    className={`flex-1 flex flex-col items-center justify-center pt-2 pb-1 text-sm transition-colors ${
      isActive ? 'text-casanare-green' : 'text-gray-500 hover:text-casanare-green'
    }`}
  >
    {icon}
    <span className="text-xs font-medium">{label}</span>
  </button>
);

const DriverNav: React.FC<DriverNavProps> = ({ activeView, setActiveView }) => {
  return (
    <footer className="bg-white shadow-[0_-2px_5px_rgba(0,0,0,0.1)] flex">
      <NavButton
        label="Servicios"
        isActive={activeView === 'services'}
        onClick={() => setActiveView('services')}
        icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V8.618a1 1 0 01.553-.894L9 5l6 3 6-3v7.764a1 1 0 01-.553.894L15 20l-6-3z" /></svg>}
      />
      <NavButton
        label="Historial"
        isActive={activeView === 'history'}
        onClick={() => setActiveView('history')}
        icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
      />
      <NavButton
        label="Perfil"
        isActive={activeView === 'profile'}
        onClick={() => setActiveView('profile')}
        icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>}
      />
    </footer>
  );
};

export default DriverNav;