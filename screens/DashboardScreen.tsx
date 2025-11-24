import React from 'react';
import { Header } from '../components/Header';
import { ActivityChart } from '../components/ActivityChart';

export const DashboardScreen: React.FC = () => {
  return (
    <div className="p-6 pt-8 pb-24">
      <Header />
      
      {/* Date Selector Strip (Mock) */}
      <div className="flex justify-between items-center mb-6 bg-white p-2 rounded-2xl shadow-sm border border-gray-100">
         {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
             <div key={i} className={`flex flex-col items-center justify-center w-10 h-12 rounded-xl text-xs font-bold ${i === 3 ? 'bg-black text-white shadow-lg' : 'text-gray-400 hover:bg-gray-50'}`}>
                 <span className="mb-1">{day}</span>
                 <span>{12 + i}</span>
             </div>
         ))}
      </div>

      {/* Main Big Stat */}
      <div className="mb-8 relative animate-fade-in">
        <div className="flex items-end gap-2">
            <h1 className="text-8xl font-black text-gray-900 tracking-tighter leading-[0.8]">8%</h1>
            <div className="mb-3">
                 <p className="text-gray-500 font-bold text-sm leading-tight">Today's<br/>Goal</p>
            </div>
        </div>
        <p className="text-sm text-gray-400 mt-2">You're doing great! Keep it up.</p>
      </div>

      {/* Quick Stats Row */}
      <div className="flex gap-4 mb-8 overflow-x-auto no-scrollbar pb-2">
        <div className="min-w-[150px] bg-white p-5 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col justify-between h-36 relative overflow-hidden group hover:shadow-md transition-all">
            <div className="z-10 relative">
                <div className="w-10 h-10 bg-orange-50 rounded-full flex items-center justify-center text-xl mb-3">💪</div>
                <h3 className="font-bold text-gray-900 text-lg">Yoga</h3>
                <p className="text-xs text-gray-400 font-medium">45 Mins</p>
            </div>
            <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-orange-100 rounded-full blur-2xl opacity-60 group-hover:scale-125 transition-transform duration-500"></div>
        </div>

        <div className="min-w-[150px] bg-white p-5 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col justify-between h-36 relative overflow-hidden group hover:shadow-md transition-all">
            <div className="z-10 relative">
                <div className="w-10 h-10 bg-purple-50 rounded-full flex items-center justify-center text-xl mb-3">🧘‍♀️</div>
                <h3 className="font-bold text-gray-900 text-lg">Mind</h3>
                <p className="text-xs text-gray-400 font-medium">30 Mins</p>
            </div>
            <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-purple-100 rounded-full blur-2xl opacity-60 group-hover:scale-125 transition-transform duration-500"></div>
        </div>
        
         <div className="min-w-[150px] bg-white p-5 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col justify-between h-36 relative overflow-hidden group hover:shadow-md transition-all">
            <div className="z-10 relative">
                <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-xl mb-3">💧</div>
                <h3 className="font-bold text-gray-900 text-lg">Water</h3>
                <p className="text-xs text-gray-400 font-medium">1.2 Liters</p>
            </div>
            <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-blue-100 rounded-full blur-2xl opacity-60 group-hover:scale-125 transition-transform duration-500"></div>
        </div>
      </div>

      {/* Chart */}
      <div className="animate-slide-up">
        <ActivityChart />
      </div>
    </div>
  );
};