export enum Page {
  Home = 'Home',
  DailyQuiz = 'DailyQuiz',
  Learning = 'Learning',
  MindsetCoach = 'MindsetCoach',
  Profile = 'Profile',
  FinancialNetwork = 'FinancialNetwork',
}

export type AuthPage = 'login' | 'signup';

export type Theme = 'light' | 'dark';

export type MentorPersonality = 'Motivational' | 'Strategic' | 'Tough Love';

export interface MentorConfig {
  name: string;
  personality: MentorPersonality;
}

export interface Quest {
  id: string;
  title: string; // This is now the Quiz Question
  completed: boolean;
  category: 'YouTube' | 'Trading' | 'Dropshipping' | 'General' | 'Mindset';
  options: string[];
  correctAnswerIndex: number;
  source: string; // e.g., "Book: Atomic Habits"
}

export type UserTitle = 'Hustler' | 'Creator' | 'Trader' | 'Ecom Pro' | 'Founder';

export interface User {
  name: string;
  avatarUrl: string;
  title: UserTitle;
  dayStreak: number;
  questsDone: number;
  coachChats: number;
}

export interface Badge {
  id: string;
  name: string;
  icon: string; // Emoji for simplicity
  description: string;
}

export interface VideoLesson {
  id: string;
  title: string;
  channelName: string;
  thumbnailUrl: string;
  duration: string;
  category: 'YouTube' | 'Trading' | 'Dropshipping';
}

export interface Book {
  id: string;
  title: string;
  author: string;
  coverUrl: string;
  description: string;
  category: 'YouTube' | 'Trading' | 'Dropshipping' | 'Mindset';
}

export interface Article {
  id: string;
  title: string;
  source: string;
  readingTime: string;
  thumbnailUrl: string;
  category: 'YouTube' | 'Trading' | 'Dropshipping' | 'Mindset';
}

// Renamed from CommunityPost
export interface NetworkPost {
  id: string;
  author: string;
  avatarUrl: string;
  content: string;
  timestamp: string;
  likes: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}