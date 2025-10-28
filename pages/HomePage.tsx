import React, { useState, useEffect } from 'react';
import { Page, Quest, MentorConfig, User } from '../types';
import { AccordionSection } from '../components/AccordionSection';
import { getDailyMotivationQuote } from '../services/geminiService';

const StatCard: React.FC<{ title: string; value: string; icon: string }> = ({ title, value, icon }) => (
    <div className="bg-white dark:bg-gradient-to-br from-purple-600 to-indigo-500 p-4 rounded-xl shadow-md flex-1 flex items-center space-x-3">
        <div className="text-3xl">{icon}</div>
        <div>
            <p className="text-sm text-gray-500 dark:text-indigo-200">{title}</p>
            <p className={`text-xl font-bold text-gray-800 dark:text-slate-50`}>{value}</p>
        </div>
    </div>
);

const FinancialNetworkCard: React.FC<{ onClick: () => void }> = ({ onClick }) => (
    <button onClick={onClick} className="bg-white dark:bg-gradient-to-br from-purple-600 to-indigo-500 p-4 rounded-xl shadow-md flex-1 flex items-center space-x-3 text-left hover:brightness-105 dark:hover:brightness-110 transition-all w-full">
        <div className="text-3xl">💬</div>
        <div>
            <p className="text-sm text-gray-500 dark:text-indigo-200">Financial Network</p>
            <p className="text-xl font-bold text-gray-800 dark:text-slate-50">Connect</p>
        </div>
    </button>
);

export const HomePage: React.FC<{ setPage: (page: Page) => void; mentorConfig: MentorConfig; quests: Quest[]; user: User }> = ({ setPage, mentorConfig, quests, user }) => {
    const dailyQuizQuestions = quests.filter(q => !q.completed).slice(0, 5);
    const quizCompleteForToday = dailyQuizQuestions.length === 0;
    const [motivationQuote, setMotivationQuote] = useState('...');

    useEffect(() => {
        getDailyMotivationQuote().then(setMotivationQuote);
    }, []);
    
    return (
        <div className="p-6 space-y-8">
            <div className="flex gap-4">
                <FinancialNetworkCard onClick={() => setPage(Page.FinancialNetwork)} />
                <StatCard title="Streak" value={`${user.dayStreak} days`} icon="🔥" />
            </div>

            <AccordionSection title="Today's Quiz" defaultOpen={true}>
                 {quizCompleteForToday ? (
                     <div className="text-center p-4">
                         <p className="font-semibold text-gray-700 dark:text-indigo-100">Great work!</p>
                         <p className="text-gray-500 dark:text-indigo-200">You've completed all available quizzes. Come back tomorrow for more!</p>
                     </div>
                 ) : (
                     <>
                         <div className="space-y-2 p-3 bg-gray-100 dark:bg-white/10 rounded-lg">
                             <p className="text-gray-800 dark:text-slate-50 font-semibold">Your daily challenge is ready: 5 questions.</p>
                             <div className="flex flex-wrap gap-2 pt-2">
                                 {[...new Set(dailyQuizQuestions.map(q => q.category))].map(category => (
                                     <span key={category} className="px-2 py-1 text-xs font-semibold rounded-full bg-purple-200 text-purple-800 dark:bg-purple-300/50 dark:text-purple-100">
                                         {category}
                                     </span>
                                 ))}
                             </div>
                         </div>
                         <button onClick={() => setPage(Page.DailyQuiz)} className="text-center w-full mt-4 text-purple-600 dark:text-purple-300 font-semibold">
                             Take Today's Quiz
                         </button>
                     </>
                 )}
            </AccordionSection>
            
            <div className="bg-white dark:bg-gradient-to-br from-purple-600 to-indigo-500 p-6 rounded-2xl shadow-lg">
                <h2 className="text-xl font-bold text-gray-800 dark:text-slate-50 mb-4">{mentorConfig.name} ✨</h2>
                <div className="bg-gray-100 dark:bg-white/10 border-l-4 border-purple-400 p-4 rounded-r-lg">
                    <p className="text-gray-700 dark:text-indigo-100 italic">"{motivationQuote}"</p>
                </div>
                <button 
                  onClick={() => setPage(Page.MindsetCoach)}
                  className="mt-4 w-full bg-gradient-to-br from-purple-600 to-indigo-500 dark:bg-white text-white dark:text-purple-600 font-bold py-3 px-4 rounded-lg shadow-md hover:brightness-105 dark:hover:bg-gray-100 transition-colors">
                    Talk to {mentorConfig.name}
                </button>
            </div>
        </div>
    );
};