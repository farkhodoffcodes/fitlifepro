export type ScreenType = 'onboarding' | 'home' | 'dashboard' | 'detail' | 'ai' | 'profile' | 'settings';

export interface Challenge {
  id: string;
  title: string;
  subtitle: string;
  percentage: number;
  imageUrl: string;
  lessons: number;
  calories: number;
  duration: number; // in minutes
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  color: string;
}

export interface Lesson {
  id: string;
  day: number;
  title: string;
  status: 'Complete' | 'Locked' | 'In Progress';
  reward: string;
  imageUrl: string;
  duration: string;
}

export interface UserStats {
  level: number;
  points: number;
  name: string;
  streak: number;
  weight: number;
}

export interface Badge {
    id: string;
    icon: string;
    name: string;
    description: string;
    unlocked: boolean;
}