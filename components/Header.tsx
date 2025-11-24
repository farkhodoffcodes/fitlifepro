import React from 'react';

interface HeaderProps {
  showBack?: boolean;
  onBack?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ showBack, onBack }) => {
  return (
    <div className="flex justify-between items-start mb-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Hello Ajeng! 👋</h1>
        <div className="flex items-center gap-2 mt-1 text-sm text-gray-500 font-medium">
          <span>Level 2 🔥</span>
          <span>•</span>
          <span>2468 pts 👀</span>
        </div>
        <p className="text-xs text-gray-400 mt-1">Upgrade All activities</p>
      </div>
      <div className="relative">
        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-md">
          <img 
            src="https://picsum.photos/100/100" 
            alt="User Avatar" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
      </div>
    </div>
  );
};