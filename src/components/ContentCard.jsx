import { Activity } from "react"; 
import { ArrowUpRight } from "lucide-react";
const ContentCard = ({ icon: Icon, title,  number, trend, color = "blue" }) => {
  const colorClasses = {
    blue: "from-blue-500 to-cyan-500",
    purple: "from-purple-500 to-pink-500",
    green: "from-emerald-500 to-teal-500",
    orange: "from-orange-500 to-red-500",
    indigo: "from-indigo-500 to-purple-500",
    pink: "from-pink-500 to-rose-500"
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-blue-200 group cursor-pointer hover:-translate-y-2 relative overflow-hidden">
      {/* Decorative gradient background */}
      <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${colorClasses[color]} opacity-5 rounded-full blur-2xl group-hover:opacity-10 transition-opacity duration-300`} />
      
      <div className="relative">
        <div className="flex items-start justify-between mb-4">
          <div className={`w-14 h-14 bg-gradient-to-br ${colorClasses[color]} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
            <Icon className="text-white" size={24} />
          </div>
          {trend && (
            <div className={`flex items-center space-x-1 ${trend.startsWith('+') ? 'text-emerald-500' : 'text-red-500'} bg-${trend.startsWith('+') ? 'emerald' : 'red'}-50 px-2 py-1 rounded-lg`}>
              <Activity size={14} />
              <span className="text-xs font-bold">{trend}</span>
            </div>
          )}
        </div>
        
        <h3 className="font-bold text-lg text-gray-800 mb-1">{title}</h3>
        <p className="text-gray-500 text-sm mb-3">{}</p>
        
        {number && (
          <p className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
            {number}
          </p>
        )}
        
        <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
          
        </div>
      </div>
    </div>
  );
};

export default ContentCard;