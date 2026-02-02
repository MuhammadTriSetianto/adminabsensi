
import React, { useState } from 'react';

import DashboardPage from '../pages/DasboarPage';
import UsersPage from '../pages/UserPage';
import CutiPage from '../pages/Cuti/ViewAllCuti';
import IzinPage from '../pages/izin/ViewIzin,';
import Sidebar from '../components/SideBar';
import NotificationsPage from '../pages/NotifikasiPage';
import { Home, Users, BarChart3, FileText, Bell, Settings } from 'lucide-react';

const MainLayout = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [activeMenu, setActiveMenu] = useState('dashboard');

  const menuItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard', badge: null },
    { id: 'users', icon: Users, label: 'Users', badge: null },
    { id: 'surat cuti', icon: FileText, label: 'Surat Cuti', badge: null },
    { id: 'surat izin', icon: FileText, label: 'Surat Izin', badge: null },
    { id: 'notifications', icon: Bell, label: 'Notifications', badge: null },
  ];

  const user = {
    name: 'John Doe',
    email: 'john@example.com',
    avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=6366f1&color=fff'
  };

  const renderPage = () => {
    switch(activeMenu) {
      case 'dashboard':
        return <DashboardPage />;
      case 'users':
        return <UsersPage />;
      case 'surat cuti':
        return <CutiPage/>;
      case 'surat izin':
        return <IzinPage/>;
      case 'notifications':
        return <NotificationsPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div className="flex h-screen w-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(148, 163, 184, 0.5);
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(148, 163, 184, 0.7);
        }
      `}</style>
      
      <Sidebar 
        isOpen={isOpen}
        toggleSidebar={() => setIsOpen(!isOpen)}
        menuItems={menuItems}
        activeMenu={activeMenu}
        onMenuClick={setActiveMenu}
        user={user}
      />
      <div className="flex-1 overflow-auto">
        <div className="p-8 max-w-7xl mx-auto">
          {renderPage()}
        </div>
      </div>
    </div>
  );
};

export default MainLayout;