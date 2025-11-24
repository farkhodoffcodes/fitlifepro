import React, { useState, useEffect } from 'react';
import { HomeScreen } from './screens/HomeScreen';
import { DashboardScreen } from './screens/DashboardScreen';
import { DetailScreen } from './screens/DetailScreen';
import { AIScreen } from './screens/AIScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { OnboardingScreen } from './screens/OnboardingScreen';
import { BottomNav } from './components/BottomNav';
import { ScreenType, Challenge } from './types';

export default function App() {
  // Navigation State
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('onboarding');
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null);
  
  // Handlers
  const navigateTo = (screen: ScreenType) => {
    setCurrentScreen(screen);
  };

  const handleOpenDetail = (challenge: Challenge) => {
    setSelectedChallenge(challenge);
    setCurrentScreen('detail');
  };

  const handleBack = () => {
    setCurrentScreen('home');
    setSelectedChallenge(null);
  };

  const handleCompleteOnboarding = () => {
      setCurrentScreen('home');
  }

  // Determine if we should show bottom nav
  const showBottomNav = ['home', 'dashboard', 'ai', 'profile'].includes(currentScreen);

  // Render logic
  const renderScreen = () => {
    switch (currentScreen) {
      case 'onboarding':
        return <OnboardingScreen onComplete={handleCompleteOnboarding} />;
      case 'home':
        return <HomeScreen onOpenDetail={handleOpenDetail} />;
      case 'dashboard':
        return <DashboardScreen />;
      case 'detail':
        return <DetailScreen challenge={selectedChallenge} onBack={handleBack} />;
      case 'ai':
        return <AIScreen />;
      case 'profile':
        return <ProfileScreen onNavigate={navigateTo} />;
      case 'settings':
        return <SettingsScreen onBack={() => navigateTo('profile')} />;
      default:
        return <HomeScreen onOpenDetail={handleOpenDetail} />;
    }
  };

  return (
    <div className="max-w-md mx-auto h-screen bg-gray-50 relative overflow-hidden flex flex-col shadow-2xl">
      {/* Main Content Area */}
      <main className={`flex-1 overflow-y-auto no-scrollbar ${showBottomNav ? 'pb-24' : ''}`}>
        {/* Wrap in a div to trigger animations on mount */}
        <div key={currentScreen} className="animate-fade-in h-full">
            {renderScreen()}
        </div>
      </main>

      {/* Sticky Bottom Navigation */}
      {showBottomNav && (
        <div className="animate-slide-up">
            <BottomNav currentScreen={currentScreen} onNavigate={navigateTo} />
        </div>
      )}
    </div>
  );
}