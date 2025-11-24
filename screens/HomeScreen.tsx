import React from 'react';
import { Header } from '../components/Header';
import { Challenge } from '../types';
import { Play, TrendingUp, Flame, Clock } from 'lucide-react';

interface HomeScreenProps {
  onOpenDetail: (challenge: Challenge) => void;
}

const challenges: Challenge[] = [
  {
    id: '1',
    title: 'Beginner',
    subtitle: 'Aerobics',
    percentage: 11,
    imageUrl: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    lessons: 10,
    calories: 230,
    duration: 15,
    difficulty: 'Beginner',
    color: 'bg-indigo-100'
  },
  {
    id: '2',
    title: 'Intermediate',
    subtitle: 'Yoga Flow',
    percentage: 35,
    imageUrl: 'https://images.unsplash.com/photo-1544367563-12123d8965cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    lessons: 12,
    calories: 180,
    duration: 20,
    difficulty: 'Intermediate',
    color: 'bg-rose-100'
  },
  {
    id: '3',
    title: 'Advanced',
    subtitle: 'HIIT Power',
    percentage: 0,
    imageUrl: 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    lessons: 20,
    calories: 450,
    duration: 45,
    difficulty: 'Advanced',
    color: 'bg-orange-100'
  }
];

export const HomeScreen: React.FC<HomeScreenProps> = ({ onOpenDetail }) => {
  return (
    <div className="p-6 pt-8 pb-24">
      <Header />

      {/* Tabs */}
      <div className="flex gap-6 mb-8 border-b border-gray-200 pb-1 overflow-x-auto no-scrollbar">
        <button className="text-gray-900 font-bold text-sm relative pb-3 flex-shrink-0">
          All activities
          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-accent rounded-full animate-pop"></span>
        </button>
        <button className="text-gray-400 font-medium text-sm pb-3 hover:text-gray-600 transition-colors flex-shrink-0">Yoga</button>
        <button className="text-gray-400 font-medium text-sm pb-3 hover:text-gray-600 transition-colors flex-shrink-0">Meditation</button>
        <button className="text-gray-400 font-medium text-sm pb-3 hover:text-gray-600 transition-colors flex-shrink-0">Strength</button>
      </div>

      {/* Hero Card - Continue Progress */}
      <div className="mb-8 animate-slide-up">
        <h2 className="text-gray-900 text-lg font-bold mb-4">Continue Training</h2>
        <div className="bg-[#1e1b4b] rounded-[2rem] p-6 text-white relative overflow-hidden shadow-xl shadow-indigo-900/20">
             <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
             
             <div className="relative z-10 flex justify-between items-center">
                <div>
                    <div className="bg-white/20 backdrop-blur-sm w-fit px-3 py-1 rounded-full text-xs font-medium mb-3">
                        Daily Challenge
                    </div>
                    <h3 className="text-2xl font-bold mb-1">Full Body<br/>Crusher</h3>
                    <div className="flex items-center gap-3 text-sm text-gray-300 mt-2">
                        <span className="flex items-center gap-1"><Clock size={14}/> 45 min</span>
                        <span>•</span>
                        <span className="flex items-center gap-1"><Flame size={14}/> 320 kcal</span>
                    </div>
                </div>
                <div className="w-14 h-14 rounded-full border-2 border-white/20 flex items-center justify-center bg-white text-primary cursor-pointer hover:scale-110 transition-transform">
                    <Play size={24} fill="currentColor" />
                </div>
             </div>
        </div>
      </div>

      {/* Challenges List */}
      <div className="space-y-6">
        <div className="flex justify-between items-end mb-2">
            <h2 className="text-gray-900 text-lg font-bold">Recommended Plans</h2>
            <button className="text-accent text-sm font-semibold">See All</button>
        </div>

        {challenges.map((challenge, index) => (
            <div 
                key={challenge.id}
                onClick={() => onOpenDetail(challenge)}
                className="bg-white p-5 rounded-[2rem] shadow-sm border border-gray-100 relative overflow-hidden cursor-pointer active:scale-[0.98] transition-all hover:shadow-md animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
            >
                <div className="flex justify-between items-center relative z-10">
                <div className="flex flex-col gap-1 z-10">
                    <div className="flex items-center gap-2 mb-2">
                        {index === 0 && <span className="bg-yellow-100 text-yellow-700 text-[10px] font-bold px-2 py-0.5 rounded-full">NEW</span>}
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide ${
                            challenge.difficulty === 'Beginner' ? 'bg-green-100 text-green-700' : 
                            challenge.difficulty === 'Intermediate' ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700'
                        }`}>{challenge.difficulty}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 leading-tight">
                        {challenge.title}
                        <br/>
                        <span className="text-gray-500 font-normal text-base">{challenge.subtitle}</span>
                    </h3>
                    
                    <div className="mt-4 flex items-end gap-3">
                        <div className="flex flex-col">
                            <span className="text-3xl font-black text-gray-900">{challenge.percentage}%</span>
                        </div>
                        <p className="text-xs text-gray-400 font-medium mb-1.5">Completed</p>
                    </div>
                </div>
                
                <div className="w-36 h-36 relative -mr-6 -mb-6">
                    <div className={`absolute inset-0 rounded-full opacity-20 blur-2xl ${challenge.color.replace('bg-', 'bg-')}`}></div>
                    <img 
                        src={challenge.imageUrl} 
                        alt={challenge.title} 
                        className="w-full h-full object-cover rounded-3xl mix-blend-multiply opacity-90 relative z-10 mask-image-gradient"
                    />
                </div>
                </div>
                {/* Progress Bar background */}
                <div className="absolute bottom-0 left-0 h-1 bg-gray-100 w-full">
                    <div 
                        className="h-full bg-accent transition-all duration-1000 ease-out" 
                        style={{ width: `${challenge.percentage}%` }}
                    ></div>
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};