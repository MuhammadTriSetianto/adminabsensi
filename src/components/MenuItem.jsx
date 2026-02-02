import { useState } from 'react';
import { ChevronRight } from 'lucide-react';

const MenuItem = ({ item, isActive, isOpen, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = item.icon;

  return (
    <button
      onClick={() => onClick(item.id)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`w-full flex items-center justify-between p-2.5 rounded-xl transition-all duration-300 group relative overflow-hidden ${
        isActive 
          ? 'bg-blue-600 shadow-lg shadow-blue-500/30' 
          : 'hover:bg-slate-700/50 hover:scale-105'
      } ${!isOpen && 'justify-center'}`}
    >
      {/* Animated background effect */}
      {isActive && (
        <div className="absolute inset-0 bg-blue-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
      )}
      
      <div className="flex items-center space-x-2.5 relative z-10">
        <div className={`${isActive ? 'bg-white/20' : 'bg-transparent'} p-1.5 rounded-lg transition-all duration-200`}>
          <Icon 
            size={18} 
            className={`${isActive ? 'text-white' : 'text-slate-300'} transition-all duration-200 ${isHovered && 'scale-110 rotate-12'}`}
          />
        </div>
        {isOpen && (
          <span className={`font-semibold text-sm ${isActive ? 'text-white' : 'text-slate-300'}`}>
            {item.label}
          </span>
        )}
      </div>
      
      {isOpen && (
        <div className="flex items-center space-x-2 relative z-10">
          {item.badge && (
            <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full font-bold shadow-lg">
              {item.badge}
            </span>
          )}
          {isActive && <ChevronRight size={16} />}
        </div>
      )}

      {!isOpen && (
        <div className="absolute left-full ml-6 px-4 py-2 bg-slate-900 text-white text-sm rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none whitespace-nowrap shadow-2xl z-50 border border-slate-700">
          {item.label}
          {item.badge && (
            <span className="ml-2 bg-red-500 px-2 py-0.5 rounded-full text-xs font-bold">
              {item.badge}
            </span>
          )}
        </div>
      )}
    </button>
  );
};

export default MenuItem