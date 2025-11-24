import React from 'react';
import { Header } from '../components/Header';
import { Settings, Award, Zap, Droplets, Trophy } from 'lucide-react';
import { ScreenType, Badge } from '../types';

interface ProfileScreenProps {
  onNavigate: (screen: ScreenType) => void;
}

const badges: Badge[] = [
    { id: '1', icon: '🏆', name: 'Early Bird', description: 'Complete 5 morning workouts', unlocked: true },
    { id: '2', icon: '🔥', name: 'On Fire', description: '7 day streak', unlocked: true },
    { id: '3', icon: '🧘‍♀️', name: 'Zen Master', description: '10 hours of meditation', unlocked: false },
    { id: '4', icon: '💪', name: 'Powerlifter', description: 'Lift 1000kg total', unlocked: false },
];

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ onNavigate }) => {
  return (
    <div className="p-6 pt-8 pb-24">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Profile</h1>
        <button 
            onClick={() => onNavigate('settings')}
            className="p-2 bg-white rounded-full shadow-sm border border-gray-100 text-gray-600 hover:text-gray-900"
        >
            <Settings size={20} />
        </button>
      </div>

      {/* User Info Card */}
      <div className="bg-white rounded-[2.5rem] p-6 shadow-xl shadow-gray-200/50 mb-8 border border-gray-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -z-0"></div>
        
        <div className="flex flex-col items-center relative z-10">
            <div className="w-24 h-24 rounded-full border-4 border-white shadow-lg overflow-hidden mb-4 relative">
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Profile" className="w-full h-full object-cover" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Ajeng Pratiwi</h2>
            <p className="text-gray-500 font-medium text-sm mb-6">Fitness Enthusiast</p>

            {/* Stats Row */}
            <div className="flex w-full justify-between px-4">
                <div className="text-center">
                    <p className="text-2xl font-black text-gray-900">23</p>
                    <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Workouts</p>
                </div>
                <div className="w-px bg-gray-200"></div>
                <div className="text-center">
                    <p className="text-2xl font-black text-gray-900">840</p>
                    <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Points</p>
                </div>
                <div className="w-px bg-gray-200"></div>
                <div className="text-center">
                    <p className="text-2xl font-black text-gray-900">12</p>
                    <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Streak</p>
                </div>
            </div>
        </div>
      </div>

      {/* Level Progress */}
      <div className="mb-8 animate-slide-up">
        <div className="flex justify-between items-end mb-2">
            <h3 className="font-bold text-gray-900">Level 2</h3>
            <span className="text-xs font-bold text-accent">240 / 500 XP</span>
        </div>
        <div className="h-3 w-full bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 w-[48%] rounded-full relative">
                <div className="absolute top-0 left-0 w-full h-full bg-white/30 animate-pulse-slow"></div>
            </div>
        </div>
        <p className="text-xs text-gray-400 mt-2">Next reward: <span className="text-gray-600 font-semibold">Pro Warmup Pack</span></p>
      </div>

      {/* Badges Grid */}
      <h3 className="font-bold text-gray-900 mb-4 text-lg">Achievements</h3>
      <div className="grid grid-cols-2 gap-4">
        {badges.map((badge, idx) => (
            <div 
                key={badge.id} 
                className={`p-4 rounded-3xl border ${badge.unlocked ? 'bg-white border-gray-100 shadow-sm' : 'bg-gray-50 border-transparent opacity-60'} flex items-center gap-3`}
                style={{ animationDelay: `${idx * 100}ms` }}
            >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl ${badge.unlocked ? 'bg-gray-50' : 'bg-gray-200 grayscale'}`}>
                    {badge.icon}
                </div>
                <div className="flex-1">
                    <p className={`font-bold text-sm ${badge.unlocked ? 'text-gray-900' : 'text-gray-500'}`}>{badge.name}</p>
                    <p className="text-[10px] text-gray-400 leading-tight mt-0.5">{badge.description}</p>
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};