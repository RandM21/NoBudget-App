import React, { useState } from 'react';
import { Page, VideoLesson, Book, Article } from '../types';
import { AccordionSection } from '../components/AccordionSection';

const mockVideoLessons: VideoLesson[] = [
    { id: 'v1', title: 'The Ultimate Guide to YouTube Automation in 2024', channelName: 'Passive Income Pro', thumbnailUrl: 'https://picsum.photos/id/10/400/225', duration: '45:12', category: 'YouTube' },
    { id: 'v2', title: 'How I Built a 7-Figure Shopify Store in 12 Months', channelName: 'Ecom King', thumbnailUrl: 'https://picsum.photos/id/20/400/225', duration: '1:12:30', category: 'Dropshipping' },
    { id: 'v3', title: 'Technical Analysis Masterclass: From Beginner to Pro', channelName: 'Trade Smart', thumbnailUrl: 'https://picsum.photos/id/30/400/225', duration: '2:30:00', category: 'Trading' },
    { id: 'v4', title: 'How to Script Videos That Go Viral', channelName: 'Creator Hub', thumbnailUrl: 'https://picsum.photos/id/11/400/225', duration: '22:45', category: 'YouTube' },
    { id: 'v5', title: 'Facebook Ads for Dropshipping: The Complete Blueprint', channelName: 'Ecom King', thumbnailUrl: 'https://picsum.photos/id/21/400/225', duration: '55:18', category: 'Dropshipping' },
    { id: 'v6', title: 'The Psychology of Trading: Mastering Your Mindset', channelName: 'Trade Smart', thumbnailUrl: 'https://picsum.photos/id/31/400/225', duration: '35:20', category: 'Trading' },
];

const mockBooks: Book[] = [
    { id: 'b1', title: 'Atomic Habits', author: 'James Clear', coverUrl: 'https://picsum.photos/id/40/300/450', description: 'A framework for improving every day.', category: 'Mindset' },
    { id: 'b2', title: 'The Intelligent Investor', author: 'Benjamin Graham', coverUrl: 'https://picsum.photos/id/41/300/450', description: 'The definitive book on value investing.', category: 'Trading' },
    { id: 'b3', title: 'Dotcom Secrets', author: 'Russell Brunson', coverUrl: 'https://picsum.photos/id/42/300/450', description: 'The underground playbook for growing your company online.', category: 'Dropshipping' },
    { id: 'b4', title: 'Crushing It!', author: 'Gary Vaynerchuk', coverUrl: 'https://picsum.photos/id/43/300/450', description: 'How great entrepreneurs build their business and influence.', category: 'YouTube' },
];

const mockArticles: Article[] = [
    { id: 'a1', title: 'The Creator Economy: 10 Trends to Watch', source: 'SignalFire', readingTime: '15 min read', thumbnailUrl: 'https://picsum.photos/id/50/400/225', category: 'YouTube' },
    { id: 'a2', title: 'How to Overcome the Fear of Losing Money in Trading', source: 'Investopedia', readingTime: '8 min read', thumbnailUrl: 'https://picsum.photos/id/51/400/225', category: 'Trading' },
    { id: 'a3', title: 'Growth Mindset vs. Fixed Mindset: How Your Beliefs Change Your Behavior', source: 'Farnam Street', readingTime: '12 min read', thumbnailUrl: 'https://picsum.photos/id/52/400/225', category: 'Mindset' },
];

type VideoFilterCategory = 'All' | VideoLesson['category'];

const VideoCard: React.FC<{ video: VideoLesson }> = ({ video }) => (
    <div className="bg-white dark:bg-gradient-to-br from-purple-600 to-indigo-500 rounded-lg shadow-md overflow-hidden flex flex-col text-gray-800 dark:text-white">
        <img src={video.thumbnailUrl} alt={video.title} className="w-full h-32 object-cover" />
        <div className="p-4 flex flex-col flex-grow">
            <p className="font-bold leading-tight flex-grow">{video.title}</p>
            <div className="flex justify-between items-center text-sm text-gray-500 dark:text-indigo-200 mt-2">
                <span>{video.channelName}</span>
                <span className="font-medium">{video.duration}</span>
            </div>
            <span className={`inline-block mt-3 px-2 py-1 text-xs font-semibold rounded-full self-start bg-gray-200 text-gray-800 dark:bg-white/20 dark:text-white`}>
                {video.category}
            </span>
        </div>
    </div>
);

const BookCard: React.FC<{ book: Book }> = ({ book }) => (
    <div className="bg-white dark:bg-gradient-to-br from-purple-600 to-indigo-500 rounded-lg shadow-md overflow-hidden flex items-start space-x-4 p-4 h-full text-gray-800 dark:text-white">
        <img src={book.coverUrl} alt={book.title} className="flex-shrink-0 w-24 h-36 object-cover rounded-md" />
        <div className="flex flex-col flex-grow">
            <p className="font-bold">{book.title}</p>
            <p className="text-sm text-gray-500 dark:text-indigo-200 mb-2">{book.author}</p>
            <p className="text-sm text-gray-700 dark:text-indigo-100 flex-grow">{book.description}</p>
            <div className="mt-auto pt-2">
                <span className={`inline-block px-2 py-1 text-xs font-semibold rounded-full bg-gray-200 text-gray-800 dark:bg-white/20 dark:text-white`}>
                    {book.category}
                </span>
            </div>
        </div>
    </div>
);

const ArticleCard: React.FC<{ article: Article }> = ({ article }) => (
    <div className="bg-white dark:bg-gradient-to-br from-purple-600 to-indigo-500 rounded-lg shadow-md overflow-hidden text-gray-800 dark:text-white">
        <img src={article.thumbnailUrl} alt={article.title} className="w-full h-32 object-cover" />
        <div className="p-4">
            <p className="font-bold leading-tight">{article.title}</p>
            <div className="flex justify-between items-center mt-2 text-gray-500 dark:text-indigo-200">
                <p className="text-sm">{article.source}</p>
                <p className="text-sm">{article.readingTime}</p>
            </div>
        </div>
    </div>
);

const FilterButton: React.FC<{ label: string; isActive: boolean; onClick: () => void }> = ({ label, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors whitespace-nowrap ${
            isActive
                ? 'bg-purple-600 text-white dark:bg-white dark:text-purple-600'
                : 'bg-gray-200 text-gray-700 dark:bg-white/20 dark:text-white'
        }`}
    >
        {label}
    </button>
);

export const LearningPage: React.FC = () => {
    const [activeLessonFilter, setActiveLessonFilter] = useState<VideoFilterCategory>('All');

    const filteredLessons = activeLessonFilter === 'All'
        ? mockVideoLessons
        : mockVideoLessons.filter(video => video.category === activeLessonFilter);

    const lessonFilters: VideoFilterCategory[] = ['All', 'YouTube', 'Dropshipping', 'Trading'];

    return (
        <div className="p-6 space-y-6">
            <AccordionSection title="Recommended Books" defaultOpen={true}>
                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {mockBooks.map(book => <BookCard key={book.id} book={book} />)}
                </div>
            </AccordionSection>

            <AccordionSection title="Curated Articles" defaultOpen={true}>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {mockArticles.map(article => <ArticleCard key={article.id} article={article} />)}
                </div>
            </AccordionSection>

            <AccordionSection title="YouTube & Video Courses" defaultOpen={true}>
                <div className="space-y-6">
                    <div className="flex space-x-2 overflow-x-auto pb-2 -mx-6 px-6">
                         {lessonFilters.map(filter => (
                            <FilterButton
                                key={filter}
                                label={filter}
                                isActive={activeLessonFilter === filter}
                                onClick={() => setActiveLessonFilter(filter)}
                            />
                        ))}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {filteredLessons.map(video => <VideoCard key={video.id} video={video} />)}
                    </div>
                </div>
            </AccordionSection>
        </div>
    );
};