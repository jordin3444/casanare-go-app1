import React, { useState } from 'react';
import Header from '../common/Header';
import UserManagement from './UserManagement';
import TripHistory from './TripHistory';
import ActivationPaymentHistory from './ActivationPaymentHistory';
import Statistics from './Statistics';
import Complaints from './Complaints';
import DriverRatings from './DriverRatings';

type AdminTab = 'stats' | 'users' | 'trips' | 'payments' | 'complaints' | 'ratings';

interface TabButtonProps {
    tab: AdminTab;
    label: string;
    activeTab: AdminTab;
    onClick: (tab: AdminTab) => void;
}

const TabButton: React.FC<TabButtonProps> = ({tab, label, activeTab, onClick}) => (
    <button 
        onClick={() => onClick(tab)}
        className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${activeTab === tab ? 'bg-casanare-green text-white' : 'text-gray-300 hover:bg-gray-700'}`}
    >
        {label}
    </button>
);

const AdminDashboard: React.FC = () => {
    const [activeTab, setActiveTab] = useState<AdminTab>('stats');

    const renderTabContent = () => {
        switch (activeTab) {
            case 'stats':
                return <Statistics />;
            case 'users':
                return <UserManagement />;
            case 'trips':
                return <TripHistory />;
            case 'payments':
                return <ActivationPaymentHistory />;
            case 'complaints':
                return <Complaints />;
            case 'ratings':
                return <DriverRatings />;
            default:
                return null;
        }
    };

    return (
        <div className="flex flex-col h-full bg-casanare-dark text-white">
            <Header title="Admin Panel" />
            <nav className="p-2 bg-casanare-dark border-b border-gray-700 flex space-x-1 sm:space-x-2 overflow-x-auto">
                <TabButton tab="stats" label="Estadísticas" activeTab={activeTab} onClick={setActiveTab} />
                <TabButton tab="users" label="Usuarios" activeTab={activeTab} onClick={setActiveTab} />
                <TabButton tab="trips" label="Viajes" activeTab={activeTab} onClick={setActiveTab} />
                <TabButton tab="payments" label="Pagos Cupo" activeTab={activeTab} onClick={setActiveTab} />
                <TabButton tab="complaints" label="Quejas" activeTab={activeTab} onClick={setActiveTab} />
                <TabButton tab="ratings" label="Calificaciones" activeTab={activeTab} onClick={setActiveTab} />
            </nav>
            <main className="flex-1 p-4 overflow-y-auto">
                {renderTabContent()}
            </main>
        </div>
    );
};

export default AdminDashboard;