import React from 'react';
import { Page } from '../types';
import { HomeIcon } from './icons/HomeIcon';
import { ActivityIcon } from './icons/ActivityIcon';
import { ProfileIcon } from './icons/ProfileIcon';
import { SparklesIcon } from './icons/SparklesIcon';
import { LearningIcon } from './icons/LearningIcon';

interface BottomNavProps {
  activePage: Page;
  setPage: (page: Page) => void;
}

const NavItem: React.FC<{
  label: string;
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, icon, isActive, onClick }) => {
  const activeClasses = 'text-purple-600 dark:text-purple-400';
  const inactiveClasses = 'text-gray-400 dark:text-slate-500';
  return (
    <button onClick={onClick} className="flex flex-col items-center justify-center w-full h-full">
      <div className={`transition-colors duration-200 ${isActive ? activeClasses : inactiveClasses}`}>
        {icon}
      </div>
      <span className={`text-xs mt-1 transition-colors duration-200 ${isActive ? activeClasses : inactiveClasses}`}>
        {label}
      </span>
    </button>
  );
};

export const BottomNav: React.FC<BottomNavProps> = ({ activePage, setPage }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-slate-700 shadow-lg">
      <div className="flex justify-around items-center h-full max-w-lg mx-auto">
        <NavItem label="Home" icon={<HomeIcon />} isActive={activePage === Page.Home} onClick={() => setPage(Page.Home)} />
        <NavItem label="Daily Quiz" icon={<ActivityIcon />} isActive={activePage === Page.DailyQuiz} onClick={() => setPage(Page.DailyQuiz)} />
        
        <button 
          onClick={() => setPage(Page.MindsetCoach)} 
          className="relative -top-6 flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-600 to-indigo-500 dark:bg-white rounded-full shadow-lg text-white dark:text-purple-500 transform hover:scale-105 transition-transform"
          aria-label="Open Mindset Coach"
        >
          <SparklesIcon className="w-8 h-8"/>
        </button>

        <NavItem label="Learn" icon={<LearningIcon />} isActive={activePage === Page.Learning} onClick={() => setPage(Page.Learning)} />
        <NavItem label="Profile" icon={<ProfileIcon />} isActive={activePage === Page.Profile} onClick={() => setPage(Page.Profile)} />
      </div>
    </nav>
  );
};