import React from 'react';
import { Home, Compass, Calendar, User, Zap } from 'lucide-react';
import { ScreenType } from '../types';

interface BottomNavProps {
  currentScreen: ScreenType;
  onNavigate: (screen: ScreenType) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentScreen, onNavigate }) => {
  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'ai', icon: Zap, label: 'AI Coach' },
    { id: 'dashboard', icon: Calendar, label: 'Schedule' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="absolute bottom-6 left-6 right-6 z-50">
        <div className="glass bg-black/90 backdrop-blur-xl text-white rounded-[2.5rem] h-[4.5rem] shadow-2xl shadow-black/20 flex items-center justify-between px-8 border border-white/10">
        {navItems.map((item) => {
            const isActive = item.id === currentScreen;
            const Icon = item.icon;

            return (
            <button
                key={item.id}
                onClick={() => onNavigate(item.id as ScreenType)}
                className={`flex flex-col items-center justify-center w-12 h-12 transition-all duration-300 relative ${
                isActive 
                    ? 'text-white transform -translate-y-4' 
                    : 'text-gray-400 hover:text-gray-200'
                }`}
            >
                <div className={`
                    absolute inset-0 rounded-full flex items-center justify-center transition-all duration-300
                    ${isActive ? 'bg-accent shadow-lg shadow-accent/40 scale-110' : 'bg-transparent'}
                `}>
                    <Icon size={isActive ? 20 : 22} strokeWidth={isActive ? 2.5 : 2} />
                </div>
                {isActive && (
                    <span className="absolute -bottom-6 text-[10px] font-bold text-gray-500 whitespace-nowrap animate-fade-in">
                        {item.label}
                    </span>
                )}
            </button>
            );
        })}
        </div>
    </div>
  );
};