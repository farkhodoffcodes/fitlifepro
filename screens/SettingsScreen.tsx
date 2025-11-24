import React from 'react';
import { ChevronLeft, Bell, Moon, Shield, HelpCircle, LogOut } from 'lucide-react';

interface SettingsScreenProps {
  onBack: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({ onBack }) => {
  return (
    <div className="p-6 pt-10 bg-gray-50 min-h-full">
      <div className="flex items-center gap-4 mb-8">
        <button 
            onClick={onBack}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-gray-700 hover:bg-gray-100"
        >
            <ChevronLeft size={20} />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
      </div>

      <div className="space-y-6">
        {/* Section 1 */}
        <div>
            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 px-2">General</h2>
            <div className="bg-white rounded-3xl p-2 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between p-4 border-b border-gray-50">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-50 text-blue-600 rounded-xl"><Bell size={18} /></div>
                        <span className="font-bold text-gray-700">Notifications</span>
                    </div>
                    <div className="w-11 h-6 bg-green-500 rounded-full relative cursor-pointer">
                        <div className="absolute top-1 right-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                    </div>
                </div>
                <div className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-purple-50 text-purple-600 rounded-xl"><Moon size={18} /></div>
                        <span className="font-bold text-gray-700">Dark Mode</span>
                    </div>
                    <div className="w-11 h-6 bg-gray-200 rounded-full relative cursor-pointer">
                        <div className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                    </div>
                </div>
            </div>
        </div>

        {/* Section 2 */}
        <div>
            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 px-2">Support</h2>
            <div className="bg-white rounded-3xl p-2 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between p-4 border-b border-gray-50 cursor-pointer hover:bg-gray-50 transition-colors rounded-t-2xl">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-orange-50 text-orange-600 rounded-xl"><Shield size={18} /></div>
                        <span className="font-bold text-gray-700">Privacy Policy</span>
                    </div>
                    <ChevronLeft size={16} className="rotate-180 text-gray-300"/>
                </div>
                <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50 transition-colors rounded-b-2xl">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-teal-50 text-teal-600 rounded-xl"><HelpCircle size={18} /></div>
                        <span className="font-bold text-gray-700">Help Center</span>
                    </div>
                    <ChevronLeft size={16} className="rotate-180 text-gray-300"/>
                </div>
            </div>
        </div>

        <button className="w-full py-4 mt-8 flex items-center justify-center gap-2 text-red-500 font-bold bg-red-50 rounded-2xl hover:bg-red-100 transition-colors">
            <LogOut size={18} />
            Log Out
        </button>

        <p className="text-center text-xs text-gray-400 mt-4">Version 2.5.0 (Build 2025)</p>
      </div>
    </div>
  );
};