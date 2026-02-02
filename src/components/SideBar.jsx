import React from 'react';
import MenuList from './MenuList';
import UserProfile from './UserProfile';
import SidebarHeader from './SideBarHeader';
const Sidebar = ({ isOpen, toggleSidebar, menuItems, activeMenu, onMenuClick, user }) => {
  return (
    <div 
      className={`${
        isOpen ? 'w-56' : 'w-16'
      } bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white transition-all duration-300 ease-in-out shadow-2xl flex flex-col relative`}
    >
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5 pointer-events-none" />
      
      <div className="relative z-10 flex flex-col h-full">
        <SidebarHeader isOpen={isOpen} toggleSidebar={toggleSidebar} />

        <MenuList 
          menuItems={menuItems} 
          activeMenu={activeMenu} 
          isOpen={isOpen}
          onMenuClick={onMenuClick}
        />
        <UserProfile isOpen={isOpen} user={user} />
      </div>
    </div>
  );
};
export default Sidebar;