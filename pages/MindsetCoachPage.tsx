import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, MentorConfig } from '../types';
import { SendIcon } from '../components/icons/SendIcon';
import { getCoachResponse } from '../services/geminiService';

const MessageBubble: React.FC<{ message: ChatMessage }> = ({ message }) => {
    const isUser = message.role === 'user';
    return (
        <div className={`flex items-end gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs md:max-w-md lg:max-w-lg px-4 py-3 rounded-2xl ${isUser ? 'bg-gray-200 dark:bg-white text-gray-800 rounded-br-none' : 'bg-gradient-to-br from-purple-600 to-indigo-500 text-white rounded-bl-none'}`}>
                <p>{message.text}</p>
            </div>
        </div>
    );
};

const TypingIndicator: React.FC = () => (
    <div className="flex items-end gap-2 justify-start">
        <div className="max-w-xs px-4 py-3 rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-500 text-white rounded-bl-none">
            <div className="flex items-center justify-center space-x-1">
                <div className="w-2 h-2 bg-white/70 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                <div className="w-2 h-2 bg-white/70 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-2 h-2 bg-white/70 rounded-full animate-bounce"></div>
            </div>
        </div>
    </div>
);

interface MindsetCoachPageProps {
    mentorConfig: MentorConfig;
    onNewMessage: () => void;
}

export const MindsetCoachPage: React.FC<MindsetCoachPageProps> = ({ mentorConfig, onNewMessage }) => {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isLoading]);
    
    useEffect(() => {
        let isCancelled = false;

        const startNewConversation = async () => {
            setIsLoading(true);
            setMessages([]); 
            
            const initialResponse = await getCoachResponse("Introduce yourself and ask me what's on my mind.", mentorConfig);
            
            if (!isCancelled) {
                setMessages([{ id: crypto.randomUUID(), role: 'model', text: initialResponse }]);
                setIsLoading(false);
            }
        };

        startNewConversation();

        return () => {
            isCancelled = true;
        };
    }, [mentorConfig]);

    const handleSend = async () => {
        if (input.trim() === '' || isLoading) return;

        const userMessage: ChatMessage = {
            id: crypto.randomUUID(),
            role: 'user',
            text: input,
        };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);
        onNewMessage();

        const responseText = await getCoachResponse(input, mentorConfig);
        
        const modelMessage: ChatMessage = {
            id: crypto.randomUUID(),
            role: 'model',
            text: responseText,
        };
        setMessages(prev => [...prev, modelMessage]);
        setIsLoading(false);
    };

    return (
        <div className="flex flex-col h-full bg-white dark:bg-slate-900">
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.map(msg => <MessageBubble key={msg.id} message={msg} />)}
                {isLoading && <TypingIndicator />}
                <div ref={messagesEndRef} />
            </div>
            <div className="p-4 bg-gray-100 dark:bg-slate-800 border-t border-gray-200 dark:border-slate-700">
                <div className="flex items-center space-x-2">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                        placeholder={`Message ${mentorConfig.name}...`}
                        className="flex-1 w-full px-4 py-2 bg-white dark:bg-slate-700 text-gray-900 dark:text-white border border-gray-300 dark:border-transparent rounded-full focus:outline-none focus:ring-2 focus:ring-purple-500"
                        disabled={isLoading}
                    />
                    <button 
                        onClick={handleSend}
                        disabled={isLoading}
                        className="w-10 h-10 flex-shrink-0 bg-gradient-to-br from-purple-600 to-indigo-500 dark:bg-white text-white dark:text-purple-500 rounded-full flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:brightness-105 dark:hover:bg-gray-200 transition-colors"
                    >
                        <SendIcon className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </div>
    );
};