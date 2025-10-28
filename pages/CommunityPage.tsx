import React from 'react';
import { NetworkPost } from '../types';

const mockPosts: NetworkPost[] = [
    { id: '1', author: 'DropshipDan', avatarUrl: 'https://picsum.photos/id/1011/100/100', content: "Just finished the 'Finding Your First Winning Product' video in the Learning Hub. My mind is blown! I've already found 3 potential products to test. This is way more systematic than I thought.", timestamp: '2h ago', likes: 88 },
    { id: '2', author: 'YT_Hustler', avatarUrl: 'https://picsum.photos/id/1025/100/100', content: "Just hit 1,000 subscribers on my automation channel. The 'Scripting Sells' module here was a game-changer. Thanks for the tips!", timestamp: '5h ago', likes: 152 },
    { id: '3', author: 'MindfulTrader', avatarUrl: 'https://picsum.photos/id/1012/100/100', content: "Highly recommend reading 'Atomic Habits' from the book list. Applying the '2-minute rule' to my daily chart analysis has been a game changer for consistency. What's one small habit you've built?", timestamp: '1d ago', likes: 45 },
    { id: '4', author: 'EcomExplorer', avatarUrl: 'https://picsum.photos/id/1013/100/100', content: "Feeling stuck on my Shopify store design. It just looks... generic. Has anyone found good resources for branding inspiration?", timestamp: '2d ago', likes: 25 },
];

const PostCard: React.FC<{ post: NetworkPost }> = ({ post }) => (
    <div className="bg-white dark:bg-gradient-to-br from-purple-600 to-indigo-500 p-4 rounded-xl shadow-md space-y-3 text-gray-800 dark:text-white">
        <div className="flex items-center space-x-3">
            <img src={post.avatarUrl} alt={post.author} className="w-12 h-12 rounded-full" />
            <div>
                <p className="font-bold">{post.author}</p>
                <p className="text-xs text-gray-500 dark:text-indigo-200">{post.timestamp}</p>
            </div>
        </div>
        <p className="text-gray-700 dark:text-indigo-100">{post.content}</p>
        <div className="border-t border-gray-200 dark:border-white/20 pt-2">
            <button className="flex items-center space-x-2 text-gray-500 dark:text-indigo-200 hover:text-red-500 dark:hover:text-red-400 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                </svg>
                <span>{post.likes}</span>
            </button>
        </div>
    </div>
);

export const FinancialNetworkPage: React.FC = () => {
    return (
        <div className="p-6 space-y-6">
            {mockPosts.map(post => <PostCard key={post.id} post={post} />)}
        </div>
    );
};