import React from 'react';
import { NBLogo } from '../components/icons/NBLogo';

interface SignUpPageProps {
    onSignUp: () => void;
    onSwitchToLogin: () => void;
}

export const SignUpPage: React.FC<SignUpPageProps> = ({ onSignUp, onSwitchToLogin }) => {
    return (
        <div className="h-screen w-screen flex items-center justify-center bg-gradient-to-br from-purple-600 to-indigo-500 p-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 space-y-6">
                <div className="text-center">
                    <NBLogo className="w-16 h-16 mx-auto" />
                    <h1 className="text-3xl font-bold text-gray-800 mt-2">Create Account</h1>
                    <p className="text-gray-500">Start your income-building journey</p>
                </div>

                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onSignUp(); }}>
                    <div>
                        <label htmlFor="email-signup" className="block text-sm font-medium text-gray-700">
                            Email Address
                        </label>
                        <input
                            type="email"
                            id="email-signup"
                            required
                            className="mt-1 block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm text-gray-900"
                        />
                    </div>

                    <div>
                        <label htmlFor="password-signup"className="block text-sm font-medium text-gray-700">
                            Password
                        </label>
                        <input
                            type="password"
                            id="password-signup"
                            required
                            className="mt-1 block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm text-gray-900"
                        />
                    </div>
                    
                    <div>
                        <label htmlFor="confirm-password-signup"className="block text-sm font-medium text-gray-700">
                            Confirm Password
                        </label>
                        <input
                            type="password"
                            id="confirm-password-signup"
                            required
                            className="mt-1 block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm text-gray-900"
                        />
                    </div>

                    <div>
                        <button
                            type="submit"
                            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-md text-white bg-gradient-to-br from-purple-600 to-indigo-500 hover:brightness-105 font-bold transition-all"
                        >
                            Sign Up
                        </button>
                    </div>
                </form>

                <div className="text-center">
                    <p className="text-sm text-gray-600">
                        Already have an account?{' '}
                        <button onClick={onSwitchToLogin} className="font-medium text-purple-600 hover:text-purple-500">
                            Log In
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};