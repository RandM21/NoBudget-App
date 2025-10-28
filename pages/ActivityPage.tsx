import React, { useState } from 'react';
import { Quest, User } from '../types';

interface DailyQuizPageProps {
  quizQuestions: Quest[];
  onComplete: (questIds: string[]) => void;
  user: User;
}

const QuizSummary: React.FC<{ score: number, total: number }> = ({ score, total }) => (
    <div className="p-8 text-center flex flex-col items-center justify-center h-full space-y-4">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Quiz Complete!</h1>
        <div className="text-8xl mt-4">🎉</div>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-sm">
            You scored <span className="font-bold text-purple-600 dark:text-purple-400">{score}</span> out of <span className="font-bold">{total}</span>.
        </p>
        <p className="text-gray-500 dark:text-gray-400">Your progress has been saved. Keep up the great work!</p>
    </div>
);

export const ActivityPage: React.FC<DailyQuizPageProps> = ({ quizQuestions, onComplete, user }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answers, setAnswers] = useState<(number | null)[]>(Array(quizQuestions.length).fill(null));
    const [showSummary, setShowSummary] = useState(false);
    
    const currentQuiz = quizQuestions[currentIndex];
    const selectedAnswer = answers[currentIndex];
    const hasSubmitted = selectedAnswer !== null;

    const handleSelectAnswer = (answerIndex: number) => {
        if (hasSubmitted) return;
        const newAnswers = [...answers];
        newAnswers[currentIndex] = answerIndex;
        setAnswers(newAnswers);
    };
    
    const handleNext = () => {
        if (currentIndex < quizQuestions.length - 1) {
            setCurrentIndex(prev => prev + 1);
        } else {
            setShowSummary(true);
            onComplete(quizQuestions.map(q => q.id));
        }
    };
    
    if (quizQuestions.length === 0) {
        return (
            <div className="p-8 text-center flex flex-col items-center justify-center h-full space-y-4">
                <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Challenge Complete!</h1>
                <p className="text-gray-600 dark:text-gray-300 max-w-sm">You've mastered all available quizzes. Come back tomorrow for a new challenge!</p>
                <div className="text-8xl mt-4">🏆</div>
            </div>
        );
    }
    
    if (showSummary) {
        const score = answers.filter((ans, i) => ans === quizQuestions[i].correctAnswerIndex).length;
        return <QuizSummary score={score} total={quizQuestions.length} />;
    }
    
    const isCorrect = selectedAnswer === currentQuiz.correctAnswerIndex;
    
    const getOptionClass = (index: number) => {
        const baseClasses = 'w-full p-4 text-left font-semibold rounded-lg border-2 transition-all duration-300 flex items-center space-x-4';
        
        // Dark mode styles
        const darkCorrect = 'dark:bg-white dark:text-purple-600 dark:border-white';
        const darkIncorrect = 'dark:bg-white dark:text-red-500 dark:border-white';
        const darkDisabled = 'dark:bg-white/5 dark:text-white dark:border-white/20 dark:opacity-50';
        const darkSelected = 'dark:bg-white dark:text-purple-600 dark:border-white dark:shadow-md';
        const darkDefault = 'dark:bg-white/10 dark:text-white dark:border-white/30 dark:hover:border-white dark:hover:bg-white/20';

        // Light mode styles
        const lightCorrect = 'bg-purple-600 text-white border-purple-600';
        const lightIncorrect = 'bg-red-500 text-white border-red-500';
        const lightDisabled = 'bg-gray-200 text-gray-500 border-gray-200 opacity-60';
        const lightSelected = 'bg-purple-500 text-white border-purple-500 shadow-md';
        const lightDefault = 'bg-white text-gray-700 border-gray-300 hover:border-purple-500 hover:text-purple-600';


        if (hasSubmitted) {
          if (index === currentQuiz.correctAnswerIndex) return `${baseClasses} ${lightCorrect} ${darkCorrect} transform scale-105 shadow-lg`;
          if (index === selectedAnswer && !isCorrect) return `${baseClasses} ${lightIncorrect} ${darkIncorrect}`;
          return `${baseClasses} ${lightDisabled} ${darkDisabled}`;
        }
        if (selectedAnswer === index) return `${baseClasses} ${lightSelected} ${darkSelected}`;
        return `${baseClasses} ${lightDefault} ${darkDefault}`;
    };
    
    const renderOptionContent = (option: string, index: number) => {
        const letter = String.fromCharCode(65 + index);
        return (
            <>
                <div className={`flex-shrink-0 w-8 h-8 rounded-md flex items-center justify-center font-bold`}>{letter}</div>
                <span>{option}</span>
            </>
        )
    };

    return (
        <div className="p-6 flex flex-col h-full">
            <div className="bg-white dark:bg-gradient-to-br from-purple-600 to-indigo-500 p-6 rounded-2xl shadow-xl flex-grow flex flex-col">
                <div className="mb-4">
                    <p className="text-sm font-semibold text-gray-500 dark:text-indigo-200 text-center mb-2">Question {currentIndex + 1} of {quizQuestions.length}</p>
                    <div className="w-full bg-gray-200 dark:bg-white/20 rounded-full h-2.5">
                        <div className="bg-purple-500 dark:bg-white h-2.5 rounded-full" style={{ width: `${((currentIndex + 1) / quizQuestions.length) * 100}%` }}></div>
                    </div>
                </div>
                
                <div className="flex-grow space-y-5">
                    <div className="text-center">
                      <h2 className="text-2xl font-bold text-gray-800 dark:text-white">💡 Knowledge Check</h2>
                      <span className="text-sm font-semibold text-purple-800 bg-purple-200 dark:text-purple-200 dark:bg-purple-400/30 px-3 py-1 rounded-full mt-2 inline-block">{currentQuiz.category} Quiz</span>
                    </div>
                    <div className="bg-gray-100 dark:bg-white/10 p-4 rounded-lg text-center">
                      <p className="text-sm font-medium text-gray-500 dark:text-indigo-200">Source: {currentQuiz.source}</p>
                      <p className="text-xl font-semibold text-gray-900 dark:text-white mt-1">{currentQuiz.title}</p>
                    </div>
                    
                    <div className="space-y-3">
                      {currentQuiz.options.map((option, index) => (
                          <button 
                              key={index} 
                              onClick={() => handleSelectAnswer(index)}
                              className={getOptionClass(index)}
                              disabled={hasSubmitted}
                          >
                              {renderOptionContent(option, index)}
                          </button>
                      ))}
                    </div>
                </div>
                
                <div className="pt-6">
                  {hasSubmitted && (
                      <div className="w-full">
                          <div className={`p-4 rounded-lg text-center mb-4 transition-opacity duration-300 ${isCorrect ? 'bg-green-100 text-green-800 dark:bg-white dark:text-purple-600' : 'bg-red-100 text-red-800 dark:bg-white dark:text-red-600'}`}>
                              <p className="font-bold text-lg">{isCorrect ? 'Correct! 🔥' : 'Not Quite!'}</p>
                              <p className="text-sm">{isCorrect ? `Great job!` : `The correct answer was "${currentQuiz.options[currentQuiz.correctAnswerIndex]}".`}</p>
                          </div>
                           <button 
                              onClick={handleNext} 
                              className="w-full bg-gradient-to-br from-purple-600 to-indigo-500 dark:bg-white text-white dark:text-purple-600 font-bold py-3 px-4 rounded-lg shadow-md hover:brightness-105 dark:hover:bg-gray-100 transition-all"
                          >
                              {currentIndex < quizQuestions.length - 1 ? 'Next Question' : 'Finish Quiz'}
                          </button>
                      </div>
                  )}
                </div>
            </div>
        </div>
    );
};