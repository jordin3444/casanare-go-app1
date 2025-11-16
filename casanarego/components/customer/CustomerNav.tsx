import React from 'react';

type CustomerView = 'request' | 'history' | 'profile';

interface CustomerNavProps {
  activeView: CustomerView;
  setActiveView: (view: CustomerView) => void;
}

const NavButton: React.FC<{
  label: string;
  isActive: boolean;
  onClick: () => void;
  // FIX: Replaced JSX.Element with React.ReactNode to resolve typescript error.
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

const CustomerNav: React.FC<CustomerNavProps> = ({ activeView, setActiveView }) => {
  return (
    <footer className="bg-white shadow-[0_-2px_5px_rgba(0,0,0,0.1)] flex">
      <NavButton
        label="Solicitar"
        isActive={activeView === 'request'}
        onClick={() => setActiveView('request')}
        icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>}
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

export default CustomerNav;