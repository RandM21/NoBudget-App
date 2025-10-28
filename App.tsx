import React, { useState, useEffect } from 'react';
import { Page, MentorConfig, Quest, User, Theme, AuthPage } from './types';
import { HomePage } from './pages/HomePage';
import { ActivityPage } from './pages/ActivityPage';
import { ProfilePage } from './pages/ProfilePage';
import { MindsetCoachPage } from './pages/MindsetCoachPage';
import { FinancialNetworkPage } from './pages/CommunityPage';
import { BottomNav } from './components/BottomNav';
import { SparklesIcon } from './components/icons/SparklesIcon';
import { LearningPage } from './pages/LearningPage';
import { LoginPage } from './pages/LoginPage';
import { SignUpPage } from './pages/SignUpPage';
import { allQuests } from './data/quests';

const pageTitles: Record<Page, string> = {
    [Page.Home]: 'Home',
    [Page.DailyQuiz]: 'Daily Quiz',
    [Page.Learning]: 'Learning Hub',
    [Page.MindsetCoach]: 'Mindset Coach', // This will be replaced dynamically
    [Page.Profile]: 'Profile',
    [Page.FinancialNetwork]: 'Financial Network',
};

const Header: React.FC<{ title: string; isCoach: boolean; onBack?: () => void }> = ({ title, isCoach, onBack }) => (
    <header className="sticky top-0 z-10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm p-4 border-b border-gray-200 dark:border-slate-700 flex items-center justify-center relative">
        {onBack && (
            <button 
                onClick={onBack} 
                className="absolute left-4 p-2 rounded-full hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors" 
                aria-label="Go back"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600 dark:text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
            </button>
        )}
        <h1 className="text-xl font-bold text-center text-gray-800 dark:text-white flex items-center justify-center gap-2">
            {isCoach && <SparklesIcon className="w-6 h-6 text-purple-500 dark:text-purple-400" />}
            {title}
        </h1>
    </header>
);

const getInitialTheme = (): Theme => {
    if (typeof window !== 'undefined' && window.localStorage) {
        const storedPrefs = window.localStorage.getItem('theme');
        if (typeof storedPrefs === 'string') {
            return storedPrefs as Theme;
        }
        const userMedia = window.matchMedia('(prefers-color-scheme: dark)');
        if (userMedia.matches) {
            return 'dark';
        }
    }
    return 'light';
};


const App: React.FC = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [authPage, setAuthPage] = useState<AuthPage>('login');
    const [activePage, setActivePage] = useState<Page>(Page.Home);
    const [quests, setQuests] = useState<Quest[]>(allQuests);
    const [user, setUser] = useState<User>({
        name: 'Jordan Lee',
        avatarUrl: 'https://picsum.photos/id/1005/200/200',
        title: 'Hustler',
        dayStreak: 0,
        questsDone: 0,
        coachChats: 0,
    });
    const [mentorConfig, setMentorConfig] = useState<MentorConfig>({ 
        name: 'AI Mentor', 
        personality: 'Motivational' 
    });
    const [theme, setTheme] = useState<Theme>(getInitialTheme);

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
    };

    const handleLogin = () => setIsLoggedIn(true);
    const handleLogout = () => setIsLoggedIn(false);
    const handleSignUp = () => setIsLoggedIn(true); // For now, sign up also logs in

    const handleDailyQuizComplete = (completedQuestIds: string[]) => {
        const newlyCompletedQuests = quests.filter(q => completedQuestIds.includes(q.id) && !q.completed);

        if (newlyCompletedQuests.length > 0) {
             setUser(prev => ({
                ...prev,
                questsDone: prev.questsDone + newlyCompletedQuests.length,
                dayStreak: prev.dayStreak + 1,
            }));

            setQuests(prevQuests =>
                prevQuests.map(q =>
                    completedQuestIds.includes(q.id) ? { ...q, completed: true } : q
                )
            );
        }

        setTimeout(() => {
            setActivePage(Page.Home);
        }, 2500); // Give user time to see the summary screen
    };

    const handleResetProgress = () => {
        setQuests(allQuests.map(q => ({...q, completed: false})));
        setUser(prev => ({
            ...prev,
            dayStreak: 0,
            questsDone: 0,
            coachChats: 0,
        }));
        setActivePage(Page.Home);
    };

    const dailyQuizQuestions = quests.filter(q => !q.completed).slice(0, 5);

    if (!isLoggedIn) {
        if (authPage === 'login') {
            return <LoginPage onLogin={handleLogin} onSwitchToSignUp={() => setAuthPage('signup')} />;
        }
        return <SignUpPage onSignUp={handleSignUp} onSwitchToLogin={() => setAuthPage('login')} />;
    }

    const renderPage = () => {
        switch (activePage) {
            case Page.Home:
                return <HomePage setPage={setActivePage} mentorConfig={mentorConfig} quests={quests} user={user} />;
            case Page.DailyQuiz:
                return <ActivityPage quizQuestions={dailyQuizQuestions} onComplete={handleDailyQuizComplete} user={user} />;
            case Page.Learning:
                return <LearningPage />;
            case Page.Profile:
                return <ProfilePage user={user} setUser={setUser} mentorConfig={mentorConfig} setMentorConfig={setMentorConfig} onLogout={handleLogout} onResetProgress={handleResetProgress} theme={theme} toggleTheme={toggleTheme} />;
            case Page.MindsetCoach:
                return <MindsetCoachPage mentorConfig={mentorConfig} onNewMessage={() => setUser(prev => ({...prev, coachChats: prev.coachChats + 1}))} />;
            case Page.FinancialNetwork:
                return <FinancialNetworkPage />;
            default:
                return <HomePage setPage={setActivePage} mentorConfig={mentorConfig} quests={quests} user={user}/>;
        }
    };
    
    const hideBottomNav = activePage === Page.MindsetCoach || activePage === Page.FinancialNetwork;
    const mainContainerClasses = hideBottomNav ? "flex flex-col flex-1 overflow-hidden" : "flex-1";
    
    const isCoachPage = activePage === Page.MindsetCoach;
    const pageTitle = isCoachPage ? mentorConfig.name : pageTitles[activePage];
    const shouldShowBackButton = activePage === Page.MindsetCoach || activePage === Page.FinancialNetwork;

    return (
        <div className="h-screen w-screen flex flex-col bg-slate-50 dark:bg-slate-900 font-sans">
            <div className={mainContainerClasses}>
                <Header 
                    title={pageTitle} 
                    isCoach={isCoachPage} 
                    onBack={shouldShowBackButton ? () => setActivePage(Page.Home) : undefined} 
                />
                <main className={`overflow-y-auto ${hideBottomNav ? 'flex-1' : 'pb-24'}`}>
                    {renderPage()}
                </main>
            </div>
            {!hideBottomNav && <BottomNav activePage={activePage} setPage={setActivePage} />}
        </div>
    );
}

export default App;