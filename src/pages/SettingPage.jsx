import React from 'react';
import PageHeader from '../components/PageHeader';
import { Settings } from 'lucide-react';

const SettingsPage = () => {
  return (
    <div>
      <PageHeader 
        title="Settings & Preferences" 
        subtitle="Customize your application to match your workflow."
      />
      <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
              <Settings className="text-white" size={40} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Configuration Panel</h3>
            <p className="text-gray-600">Your settings and preferences will be configured here</p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default SettingsPage