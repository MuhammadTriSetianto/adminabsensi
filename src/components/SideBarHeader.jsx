import React, { useState } from 'react';
import { 
  Home, 
  Users, 
  BarChart3, 
  Settings, 
  FileText, 
  Bell,
  Menu,
  X,
  ChevronRight,
  LogOut,
  Search,
  TrendingUp,
  Calendar,
  ShoppingCart,
  Sparkles,
  ArrowUpRight,
  Activity
} from 'lucide-react';
const SidebarHeader = ({ isOpen, toggleSidebar }) => {
  return (
    <div className="p-3 flex items-center justify-between border-b border-slate-700/50 backdrop-blur-sm flex-shrink-0">
      <div className={`flex items-center space-x-2 ${!isOpen && 'justify-center w-full'}`}>
        <div className="relative w-9 h-9 bg-gradient-to-br from-violet-500 via-purple-500 to-fuchsia-500 rounded-xl flex items-center justify-center font-bold text-base shadow-lg shadow-purple-500/50 animate-pulse">
          <Sparkles className="absolute -top-1 -right-1 w-3 h-3 text-yellow-300" />
          <span className="relative z-10">A</span>
        </div>
        {isOpen && (
          <div className="overflow-hidden">
            <h2 className="font-bold text-base tracking-tight bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              AdminPanel
            </h2>
          </div>
        )}
      </div>
      <button 
        onClick={toggleSidebar}
        className="p-2 hover:bg-slate-700/50 rounded-xl transition-all duration-200 hover:scale-110 active:scale-95"
      >
        {isOpen ? <X size={18} /> : <Menu size={18} />}
      </button>
    </div>
  );
};
export default SidebarHeader