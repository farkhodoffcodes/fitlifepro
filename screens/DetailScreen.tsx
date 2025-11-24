import React from 'react';
import { ChevronLeft, PlayCircle, Lock, CheckCircle2, Award, Flame, Timer } from 'lucide-react';
import { Challenge } from '../types';

interface DetailScreenProps {
  challenge: Challenge | null;
  onBack: () => void;
}

export const DetailScreen: React.FC<DetailScreenProps> = ({ challenge, onBack }) => {
  if (!challenge) return null;

  return (
    <div className="bg-gray-50 min-h-full pb-8">
      {/* Hero Header */}
      <div className="relative h-[45vh] bg-gray-900 text-white rounded-b-[3rem] overflow-hidden shadow-2xl">
        <img 
            src={challenge.imageUrl} 
            className="absolute inset-0 w-full h-full object-cover opacity-60"
            alt="Hero"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30"></div>
        
        <div className="absolute inset-0 p-6 pt-10 flex flex-col justify-between">
            <div className="flex justify-between items-center">
                <button 
                    onClick={onBack}
                    className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                >
                    <ChevronLeft size={24} />
                </button>
            </div>

            <div className="mb-6 animate-slide-up">
                <div className="flex items-center gap-2 mb-3">
                    <span className="px-3 py-1 bg-accent rounded-full text-xs font-bold shadow-lg shadow-accent/40">
                        {challenge.difficulty}
                    </span>
                    <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold">
                        {challenge.lessons} Lessons
                    </span>
                </div>
                <h1 className="text-4xl font-black mb-2">{challenge.subtitle}</h1>
                <p className="text-gray-300 text-sm max-w-[80%] leading-relaxed">
                    Master the basics of {challenge.subtitle.toLowerCase()} with this comprehensive {challenge.difficulty.toLowerCase()} course designed to improve flexibility.
                </p>
                
                <div className="flex gap-6 mt-6">
                    <div className="flex items-center gap-2">
                        <div className="p-2 bg-white/10 rounded-full"><Timer size={18} className="text-blue-300"/></div>
                        <div>
                            <p className="text-xs text-gray-400">Duration</p>
                            <p className="font-bold text-sm">{challenge.duration} min/day</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                         <div className="p-2 bg-white/10 rounded-full"><Flame size={18} className="text-orange-300"/></div>
                        <div>
                            <p className="text-xs text-gray-400">Burn</p>
                            <p className="font-bold text-sm">{challenge.calories} Kcal</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* Curriculum */}
      <div className="px-6 -mt-10 relative z-10 space-y-4">
        <div className="flex justify-between items-end mb-2 px-2">
             <h3 className="font-bold text-gray-900 text-lg">Schedule</h3>
             <span className="text-xs font-medium text-gray-500">{challenge.percentage}% Completed</span>
        </div>

        {[1, 2, 3, 4, 5].map((day, index) => {
            const isCompleted = index === 0;
            const isLocked = index > 1;
            const isCurrent = index === 1;

            return (
                <div 
                    key={day} 
                    className={`bg-white p-4 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4 transition-all duration-300 
                    ${isLocked ? 'opacity-60 grayscale' : 'hover:shadow-md hover:scale-[1.02] cursor-pointer'}
                    ${isCurrent ? 'ring-2 ring-accent ring-offset-2' : ''}
                    `}
                >
                    <div className="relative w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0 bg-gray-100">
                        <img 
                            src={`https://picsum.photos/seed/${day * 123}/150/150`} 
                            className="w-full h-full object-cover" 
                            alt={`Day ${day}`} 
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                            {isCompleted ? <CheckCircle2 size={24} className="text-white"/> : 
                             isLocked ? <Lock size={20} className="text-white/80"/> : 
                             <PlayCircle size={24} className="text-white"/>}
                        </div>
                    </div>
                    
                    <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Day {day}</span>
                            {day % 2 === 0 && !isLocked && (
                                <span className="flex items-center gap-1 text-[10px] bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full font-bold">
                                    <Award size={10} /> BONUS
                                </span>
                            )}
                        </div>
                        <h4 className="font-bold text-gray-900 text-sm">
                            {index === 0 ? 'Foundation Basics' : 
                             index === 1 ? 'Core Strengthening' : 
                             index === 2 ? 'Balance & Stability' : 
                             'Endurance Flow'}
                        </h4>
                        <div className="flex items-center gap-3 mt-1.5">
                            <span className="text-xs text-gray-500 font-medium">{10 + day * 2} mins</span>
                            <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                            <span className="text-xs text-gray-500 font-medium">Video</span>
                        </div>
                    </div>
                </div>
            );
        })}
      </div>
      <div className="h-24"></div>
    </div>
  );
};