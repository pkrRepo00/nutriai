import React, { useState } from 'react';
import { signUp, login } from '../services/authService';
import { useAppStore } from '../store/useAppStore';
import { LogoIcon, SpinnerIcon, EyeIcon, EyeSlashIcon } from './icons';

interface LoginProps {}

const Login: React.FC<LoginProps> = () => {
    const { login: loginUser, startGuestSession } = useAppStore(state => state.actions);

    const [isLoginView, setIsLoginView] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [message, setMessage] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !password) {
            setError('Please fill in all fields.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setMessage(null);

        try {
            if (isLoginView) {
                const response = await login(email, password);
                if (response.success && response.user) {
                    loginUser(response.user);
                } else {
                    setError(response.message);
                }
            } else {
                const response = await signUp(email, password);
                 if (response.success) {
                    setMessage(response.message);
                    setIsLoginView(true); // Switch to login view after successful signup
                    setEmail('');
                    setPassword('');
                } else {
                    setError(response.message);
                }
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col justify-center items-center p-4">
            <div className="w-full max-w-md">
                <div className="flex justify-center items-center gap-3 mb-6">
                    <LogoIcon className="h-10 w-10 text-primary" />
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                        NutriAI
                    </h1>
                </div>

                <div className="bg-white dark:bg-gray-800 shadow-2xl rounded-2xl p-8">
                    <h2 className="text-2xl font-bold text-center text-gray-800 dark:text-gray-200 mb-2">
                        {isLoginView ? 'Welcome Back!' : 'Create Your Account'}
                        <small className="block text-sm font-normal">Local demo only. Use a fictional email and a throwaway password. Credentials are readable in browser storage.</small>
                    </h2>
                    <p className="text-center text-gray-500 dark:text-gray-400 mb-6">
                        {isLoginView ? 'Sign in to continue your journey.' : 'Get started with your personal nutrition guide.'}
                    </p>
                    
                    {error && <p className="mb-4 text-center text-sm text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/40 p-3 rounded-md">{error}</p>}
                    {message && <p className="mb-4 text-center text-sm text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/40 p-3 rounded-md">{message}</p>}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Email Address
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 text-gray-900 dark:text-white focus:outline-none focus:ring-primary focus:border-primary"
                            />
                        </div>

                        <div>
                            <label htmlFor="password"className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Password
                            </label>
                            <div className="relative mt-1">
                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? 'text' : 'password'}
                                    autoComplete={isLoginView ? "current-password" : "new-password"}
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="block w-full px-3 py-2 pr-10 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 text-gray-900 dark:text-white focus:outline-none focus:ring-primary focus:border-primary"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                >
                                    {showPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                                </button>
                            </div>
                        </div>

                        <div>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:bg-gray-400 dark:disabled:bg-gray-600 transition-colors"
                            >
                                {isLoading ? <SpinnerIcon className="h-5 w-5 animate-spin" /> : (isLoginView ? 'Sign In' : 'Create Account')}
                            </button>
                        </div>
                    </form>

                     <div className="mt-6 relative">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-300 dark:border-gray-600" />
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-2 bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400">Or</span>
                        </div>
                    </div>

                    <div className="mt-6">
                        <button
                            onClick={startGuestSession}
                            className="w-full flex justify-center py-3 px-4 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
                        >
                            Continue as Guest
                        </button>
                    </div>

                    <p className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
                        {isLoginView ? "Don't have an account?" : 'Already have an account?'}
                        <button onClick={() => { setIsLoginView(!isLoginView); setError(null); setMessage(null);}} className="ml-1 font-medium text-primary hover:text-primary-600">
                            {isLoginView ? 'Sign Up' : 'Sign In'}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;