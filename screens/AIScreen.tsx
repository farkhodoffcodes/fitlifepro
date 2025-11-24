import React, { useState } from 'react';
import { generateWellnessTip, generateWorkoutPlan } from '../services/geminiService';
import { Sparkles, Dumbbell, Zap, Loader2, MessageSquare, ArrowRight } from 'lucide-react';

export const AIScreen: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'tips' | 'plan'>('tips');

  const handleGetTip = async () => {
    setLoading(true);
    const tip = await generateWellnessTip('fitness motivation and healthy habits');
    setResponse(tip);
    setLoading(false);
  };

  const handleGetPlan = async () => {
    setLoading(true);
    const plan = await generateWorkoutPlan('beginner', '15');
    setResponse(plan);
    setLoading(false);
  };

  return (
    <div className="p-6 pt-10 h-full flex flex-col pb-24">
      <div className="flex items-center justify-between mb-8">
        <div>
            <h1 className="text-2xl font-bold text-gray-900">AI Coach</h1>
            <p className="text-xs text-gray-500 font-medium">Powered by Gemini 2.5</p>
        </div>
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-indigo-200">
            <Sparkles size={20} />
        </div>
      </div>

      {/* Toggle */}
      <div className="flex p-1 bg-gray-200/50 rounded-2xl mb-6">
        <button 
          onClick={() => { setActiveTab('tips'); setResponse(null); }}
          className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all duration-300 flex items-center justify-center gap-2 ${
            activeTab === 'tips' 
              ? 'bg-white text-gray-900 shadow-sm scale-[1.02]' 
              : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          <Zap size={16} /> Motivation
        </button>
        <button 
          onClick={() => { setActiveTab('plan'); setResponse(null); }}
          className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all duration-300 flex items-center justify-center gap-2 ${
            activeTab === 'plan' 
              ? 'bg-white text-gray-900 shadow-sm scale-[1.02]' 
              : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          <Dumbbell size={16} /> Plans
        </button>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col relative">
        <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 flex-1 flex flex-col items-center justify-center text-center relative overflow-hidden transition-all duration-500">
            {/* Decorative background blobs */}
            <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${activeTab === 'tips' ? 'from-yellow-100 to-orange-50' : 'from-blue-100 to-indigo-50'} rounded-full blur-3xl opacity-50 -z-0 translate-x-1/3 -translate-y-1/3`}></div>
            <div className={`absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr ${activeTab === 'tips' ? 'from-rose-100 to-pink-50' : 'from-cyan-100 to-blue-50'} rounded-full blur-3xl opacity-50 -z-0 -translate-x-1/3 translate-y-1/3`}></div>

            <div className="relative z-10 w-full h-full flex flex-col">
                {loading ? (
                    <div className="flex-1 flex flex-col items-center justify-center gap-4 animate-fade-in">
                        <div className="relative">
                            <div className="w-16 h-16 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <Sparkles size={20} className="text-indigo-600 animate-pulse" />
                            </div>
                        </div>
                        <p className="text-sm font-bold text-gray-400 animate-pulse">Thinking...</p>
                    </div>
                ) : response ? (
                    <div className="flex-1 flex flex-col animate-slide-up text-left w-full">
                         <div className="w-12 h-12 bg-black text-white rounded-2xl flex items-center justify-center mb-4 shadow-lg">
                            <MessageSquare size={24} />
                         </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-4">
                            {activeTab === 'tips' ? 'Here is your tip:' : 'Your Custom Plan:'}
                        </h3>
                        <div className="flex-1 overflow-y-auto no-scrollbar pr-2">
                            <p className="text-gray-600 leading-relaxed font-medium text-lg whitespace-pre-wrap">
                                {response}
                            </p>
                        </div>
                        <button 
                            onClick={() => setResponse(null)}
                            className="mt-6 w-full py-4 bg-gray-50 text-gray-600 rounded-2xl text-sm font-bold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
                        >
                            Ask Another
                        </button>
                    </div>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center gap-6 animate-fade-in">
                        <div className={`w-24 h-24 rounded-3xl flex items-center justify-center shadow-lg transform rotate-3 transition-transform hover:rotate-6 ${activeTab === 'tips' ? 'bg-orange-100 text-orange-500' : 'bg-indigo-100 text-indigo-500'}`}>
                            {activeTab === 'tips' ? <Zap size={48} /> : <Dumbbell size={48} />}
                        </div>
                        <div>
                            <h3 className="text-2xl font-black text-gray-900 mb-2">
                                {activeTab === 'tips' ? 'Daily Inspiration' : 'Instant Workout'}
                            </h3>
                            <p className="text-gray-400 font-medium max-w-[240px] mx-auto leading-relaxed">
                                {activeTab === 'tips' 
                                    ? 'Feeling stuck? Get a personalized wellness tip to boost your mood immediately.' 
                                    : 'No time to plan? Generate a quick 15-minute routine tailored to you.'}
                            </p>
                        </div>
                        <button
                            onClick={activeTab === 'tips' ? handleGetTip : handleGetPlan}
                            className="group relative bg-black text-white px-8 py-4 rounded-2xl font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition-all w-full max-w-[200px] flex items-center justify-center gap-2 overflow-hidden"
                        >
                            <span className="relative z-10">{activeTab === 'tips' ? 'Inspire Me' : 'Create Plan'}</span>
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform relative z-10" />
                            
                            {/* Shiny effect */}
                            <div className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 group-hover:animate-slide-in-right"></div>
                        </button>
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};