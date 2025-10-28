import React, { useState, useEffect, useRef } from 'react';
import { Badge, MentorConfig, MentorPersonality, User, UserTitle, Theme } from '../types';
import { AccordionSection } from '../components/AccordionSection';

const mockBadges: Badge[] = [
    { id: 'b1', name: 'Quiz Starter', icon: '🧠', description: 'Completed your first daily quiz.' },
    { id: 'b2', name: 'Streaker', icon: '🔥', description: 'Maintained a 7-day streak.' },
    { id: 'b3', name: 'Quiz Apprentice', icon: '📚', description: 'Completed 10 quizzes.' },
    { id: 'b4', name: 'Perfect Score', icon: '🎯', description: 'Answered a quiz correctly on the first try.' },
];

const ProfileStat: React.FC<{ value: string; label: string }> = ({ value, label }) => (
    <div className="text-center">
        <p className="text-2xl font-bold text-gray-800 dark:text-white">{value}</p>
        <p className="text-sm text-gray-500 dark:text-indigo-200">{label}</p>
    </div>
);

const BadgeItem: React.FC<{ badge: Badge }> = ({ badge }) => (
    <div className="flex flex-col items-center text-center p-2 bg-gray-100 dark:bg-white/10 rounded-lg">
        <span className="text-4xl">{badge.icon}</span>
        <p className="text-sm font-bold mt-1 text-gray-800 dark:text-white">{badge.name}</p>
        <p className="text-xs text-gray-500 dark:text-indigo-200">{badge.description}</p>
    </div>
);

const personalityOptions: { id: MentorPersonality; label: string; description: string }[] = [
    { id: 'Motivational', label: 'Motivational', description: 'Uplifting, supportive, and encouraging.' },
    { id: 'Strategic', label: 'Strategic', description: 'Analytical, data-driven, and efficient.' },
    { id: 'Tough Love', label: 'Tough Love', description: 'Direct, no-nonsense, and accountable.' },
];

const titleOptions: UserTitle[] = ['Hustler', 'Creator', 'Trader', 'Ecom Pro', 'Founder'];

interface ProfilePageProps {
    user: User;
    setUser: (user: User) => void;
    mentorConfig: MentorConfig;
    setMentorConfig: (config: MentorConfig) => void;
    onLogout: () => void;
    onResetProgress: () => void;
    theme: Theme;
    toggleTheme: () => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ user, setUser, mentorConfig, setMentorConfig, onLogout, onResetProgress, theme, toggleTheme }) => {
    const [localUser, setLocalUser] = useState<User>(user);
    const [localMentorConfig, setLocalMentorConfig] = useState<MentorConfig>(mentorConfig);
    const [saved, setSaved] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    
    useEffect(() => {
        setLocalUser(user);
    }, [user]);
    
    useEffect(() => {
        setLocalMentorConfig(mentorConfig);
    }, [mentorConfig]);

    const handleAvatarClick = () => {
        fileInputRef.current?.click();
    };

    const handleAvatarChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setLocalUser(prev => ({ ...prev, avatarUrl: reader.result as string }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSave = () => {
        setUser(localUser);
        setMentorConfig(localMentorConfig);
        setSaved(true);
        setTimeout(() => setSaved(false), 2000); // Hide message after 2s
    };
    
    const handleResetClick = () => {
        if (window.confirm('Are you sure you want to reset all your progress? This action cannot be undone.')) {
            onResetProgress();
        }
    };

    return (
        <div className="p-6 space-y-8 text-gray-800 dark:text-white">
            <div className="relative flex flex-col items-center space-y-4">
                 <div className="relative group">
                    <img src={localUser.avatarUrl} alt="User Avatar" className="w-24 h-24 rounded-full shadow-lg ring-4 ring-purple-500 dark:ring-white" />
                    <button onClick={handleAvatarClick} className="absolute inset-0 bg-black bg-opacity-50 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                        Edit
                    </button>
                    <input type="file" ref={fileInputRef} onChange={handleAvatarChange} accept="image/*" className="hidden" />
                 </div>
                <div>
                    <h1 className="text-2xl font-bold text-center">{localUser.name}</h1>
                    <p className="text-center text-gray-500 dark:text-gray-400">{localUser.title}</p>
                </div>
            </div>

            <div className="grid grid-cols-3 gap-4 bg-white dark:bg-gradient-to-br from-purple-600 to-indigo-500 p-4 rounded-xl shadow-md">
                <ProfileStat value={user.dayStreak.toString()} label="Day Streak" />
                <ProfileStat value={user.questsDone.toString()} label="Quizzes Done" />
                <ProfileStat value={user.coachChats.toString()} label="Coach Chats" />
            </div>
            
            <AccordionSection title="Settings">
                 <div className="p-4 rounded-lg bg-gray-100 dark:bg-white/10 flex items-center justify-between">
                     <div>
                         <label className="font-semibold text-gray-800 dark:text-white">Appearance</label>
                         <p className="text-sm text-gray-600 dark:text-gray-400">Switch between light and dark mode</p>
                     </div>
                     <button onClick={toggleTheme} className="relative inline-flex items-center h-6 rounded-full w-11 transition-colors bg-gray-300 dark:bg-gray-700">
                         <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${theme === 'dark' ? 'translate-x-6' : 'translate-x-1'}`} />
                     </button>
                 </div>
            </AccordionSection>

            <AccordionSection title="Edit Profile">
                <div className="space-y-4">
                    <div>
                        <label htmlFor="userName" className="block text-sm font-medium text-gray-600 dark:text-gray-300">Name</label>
                        <input
                            type="text"
                            id="userName"
                            value={localUser.name}
                            onChange={(e) => setLocalUser(prev => ({ ...prev, name: e.target.value }))}
                            className="mt-1 block w-full px-3 py-2 bg-white dark:bg-white/10 border border-gray-300 dark:border-white/30 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm text-gray-900 dark:text-white"
                        />
                    </div>
                    <div>
                        <label htmlFor="userTitle" className="block text-sm font-medium text-gray-600 dark:text-gray-300">Title</label>
                        <select
                            id="userTitle"
                            value={localUser.title}
                            onChange={(e) => setLocalUser(prev => ({ ...prev, title: e.target.value as UserTitle }))}
                            className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-900 border border-gray-300 dark:border-white/30 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm text-gray-900 dark:text-white"
                        >
                            {titleOptions.map(title => <option key={title} value={title}>{title}</option>)}
                        </select>
                    </div>
                </div>
            </AccordionSection>

            <AccordionSection title="Customize Your Mentor">
                <div className="space-y-4">
                    <div>
                        <label htmlFor="mentorName" className="block text-sm font-medium text-gray-600 dark:text-gray-300">Mentor Name</label>
                        <input
                            type="text"
                            id="mentorName"
                            value={localMentorConfig.name}
                            onChange={(e) => setLocalMentorConfig(prev => ({ ...prev, name: e.target.value }))}
                            className="mt-1 block w-full px-3 py-2 bg-white dark:bg-white/10 border border-gray-300 dark:border-white/30 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm text-gray-900 dark:text-white"
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-gray-600 dark:text-gray-300">Personality</label>
                        <div className="mt-2 space-y-2">
                            {personalityOptions.map((option) => (
                                <div key={option.id} onClick={() => setLocalMentorConfig(prev => ({...prev, personality: option.id}))} className={`flex items-center p-3 rounded-lg cursor-pointer border-2 ${localMentorConfig.personality === option.id ? 'border-purple-500 dark:border-white bg-purple-50 dark:bg-white/20' : 'border-gray-300 dark:border-white/30'}`}>
                                    <input
                                        type="radio"
                                        id={option.id}
                                        name="personality"
                                        value={option.id}
                                        checked={localMentorConfig.personality === option.id}
                                        onChange={(e) => setLocalMentorConfig(prev => ({...prev, personality: e.target.value as MentorPersonality}))}
                                        className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 bg-gray-100 dark:bg-gray-700"
                                    />
                                    <div className="ml-3 text-sm">
                                        <label htmlFor={option.id} className="font-medium text-gray-900 dark:text-white">{option.label}</label>
                                        <p className="text-gray-500 dark:text-gray-400">{option.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </AccordionSection>
            
            <button onClick={handleSave} className="w-full bg-gradient-to-br from-purple-600 to-indigo-500 dark:bg-white text-white dark:text-purple-600 font-bold py-2 px-4 rounded-lg shadow-md hover:brightness-105 dark:hover:bg-gray-100 transition-colors disabled:opacity-50">
                {saved ? 'Saved!' : 'Save Changes'}
            </button>


            <div className="bg-white dark:bg-gradient-to-br from-purple-600 to-indigo-500 p-4 rounded-xl shadow-md">
                 <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4 text-center">Badges Earned</h2>
                 <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {mockBadges.map(badge => <BadgeItem key={badge.id} badge={badge} />)}
                 </div>
            </div>
            
            <div className="bg-red-100 dark:bg-red-400/20 p-4 rounded-xl shadow-md border border-red-300 dark:border-red-500/50 space-y-4">
                 <h2 className="text-xl font-bold text-red-800 dark:text-red-200 text-center">Danger Zone</h2>
                 <p className="text-sm text-red-700 dark:text-red-300 text-center">This action cannot be undone. This will reset all your quiz progress and stats.</p>
                 <button 
                     onClick={handleResetClick}
                     className="w-full bg-red-500 dark:bg-white text-white dark:text-red-500 font-bold py-2 px-4 rounded-lg shadow-md hover:bg-red-600 dark:hover:bg-gray-100 transition-colors">
                     Reset All Progress
                 </button>
            </div>

            <button 
                onClick={onLogout}
                className="w-full bg-gray-200 dark:bg-white/80 text-gray-700 dark:text-gray-800 font-bold py-3 px-4 rounded-lg shadow-md hover:bg-gray-300 dark:hover:bg-white transition-colors">
                Log Out
            </button>
        </div>
    );
};