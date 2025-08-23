
import React, { useState } from 'react';
import { guideData, NutrientCategory, NutrientCardData } from '../data/guideData';
import { LightBulbIcon, SparklesIcon, CheckCircleIcon, ArrowRightIcon, BookOpenIcon, TrophyIcon } from './icons';

interface AppGuideProps {
    setView: (view: 'log' | 'progress' | 'plan' | 'reports' | 'achievements' | 'guide') => void;
}

const Section: React.FC<{ title: string, children: React.ReactNode, icon?: React.ReactNode }> = ({ title, children, icon }) => (
    <div className="bg-white dark:bg-gray-800/50 p-6 rounded-3xl shadow-lg animate-fade-in-scale-up">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800 dark:text-gray-200 flex items-center justify-center gap-3">
            {icon}
            <span>{title}</span>
        </h2>
        {children}
    </div>
);

const NutrientCard: React.FC<{ nutrient: NutrientCardData }> = ({ nutrient }) => (
    <div className="group relative border-2 border-gray-200 dark:border-gray-700 rounded-xl p-4 hover:border-primary dark:hover:border-primary transition-all duration-300">
        <h4 className="font-bold text-lg text-primary">{nutrient.name}</h4>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{nutrient.function}</p>
        <div className="text-xs space-y-1">
            <p><strong className="font-semibold text-gray-700 dark:text-gray-300">Sources:</strong> {nutrient.sources.join(', ')}</p>
            <p><strong className="font-semibold text-gray-700 dark:text-gray-300">Goal:</strong> {nutrient.dailyGoal}</p>
            <p><strong className="font-semibold text-gray-700 dark:text-gray-300">Deficiency:</strong> {nutrient.deficiencySigns.join(', ')}</p>
        </div>
        <div className="absolute -top-2 -right-2 hidden group-hover:block bg-primary text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg animate-fade-in-scale-up">
            <LightBulbIcon className="h-4 w-4 inline-block -mt-1 mr-1" />
            {nutrient.tooltip}
        </div>
    </div>
);

const AppGuide: React.FC<AppGuideProps> = ({ setView }) => {
    const [activeNutrientTab, setActiveNutrientTab] = useState<NutrientCategory>('Vitamins');

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            {/* 1. Overview */}
            <div className="text-center p-6 bg-gradient-to-br from-primary/10 to-transparent dark:from-primary/20 dark:to-transparent rounded-3xl">
                <h1 className="text-4xl font-extrabold text-gray-800 dark:text-white mb-2">Welcome to NutriAI</h1>
                <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                    Your personal nutrition companion. Track meals, monitor nutrients, and reach your health goals with the power of AI.
                </p>
                 <button 
                    onClick={() => document.getElementById('nutrient-guides')?.scrollIntoView({ behavior: 'smooth' })}
                    className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-full shadow-lg hover:bg-primary-600 transition-transform hover:scale-105"
                >
                    Get Started
                    <ArrowRightIcon className="h-5 w-5" />
                </button>
            </div>
            
            {/* 2. Nutrient Guides */}
            <Section title="Nutrient Guides" icon={<SparklesIcon className="h-7 w-7 text-primary" />}>
                <div id="nutrient-guides" className="mb-4 flex justify-center border-b border-gray-200 dark:border-gray-700 flex-wrap">
                    {Object.keys(guideData.nutrientGuides).map(tabName => (
                        <button
                            key={tabName}
                            onClick={() => setActiveNutrientTab(tabName as NutrientCategory)}
                            className={`px-4 py-2 font-semibold transition-colors ${activeNutrientTab === tabName ? 'border-b-2 border-primary text-primary' : 'text-gray-500 hover:text-gray-800 dark:hover:text-gray-200'}`}
                        >
                            {tabName}
                        </button>
                    ))}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {guideData.nutrientGuides[activeNutrientTab].map(nutrient => (
                        <NutrientCard key={nutrient.name} nutrient={nutrient} />
                    ))}
                </div>
            </Section>

            {/* 3. Balanced Plate & Meal Tips */}
            <Section title="The Balanced Plate" icon={<CheckCircleIcon className="h-7 w-7 text-green-500" />}>
                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    {/* Plate Visual */}
                    <div className="relative w-64 h-64 mx-auto">
                        <div className="absolute inset-0 rounded-full bg-yellow-300 dark:bg-yellow-800 flex items-center justify-center text-center p-4">
                            <span className="font-bold text-yellow-800 dark:text-yellow-200">1/4 Plate<br/>Complex<br/>Carbs</span>
                        </div>
                        <div className="absolute top-0 left-0 w-1/2 h-full rounded-l-full bg-green-400 dark:bg-green-700 clip-path-polygon-[0%_0%,_100%_0%,_100%_100%,_0%_100%]" style={{ clipPath: 'polygon(0% 0%, 100% 0, 100% 100%, 0% 100%)' }}>
                             <div className="w-full h-full rounded-l-full bg-green-400 dark:bg-green-700 flex items-center justify-center text-center p-4">
                                <span className="font-bold text-green-800 dark:text-green-200">1/2 Plate<br/>Vegetables</span>
                            </div>
                        </div>
                         <div className="absolute top-0 right-0 w-1/2 h-1/2 rounded-tr-full bg-red-300 dark:bg-red-800 flex items-center justify-center text-center p-4">
                            <span className="font-bold text-red-800 dark:text-red-200">1/4 Plate<br/>Protein</span>
                        </div>
                         <div className="absolute w-20 h-20 bg-blue-300 dark:bg-blue-800 rounded-full bottom-8 right-0 border-4 border-white dark:border-gray-800 flex items-center justify-center text-center p-1">
                             <span className="font-bold text-xs text-blue-800 dark:text-blue-200">Thumb of Healthy Fats</span>
                         </div>
                    </div>
                    {/* Tips Accordion */}
                    <div className="space-y-2">
                        <details className="bg-gray-50 dark:bg-gray-900/50 p-3 rounded-lg open:bg-primary/10 dark:open:bg-primary/20 transition-colors">
                            <summary className="font-semibold cursor-pointer">Healthy Swaps</summary>
                            <ul className="mt-2 text-sm text-gray-600 dark:text-gray-400 list-disc list-inside space-y-1">
                                {guideData.mealTips.swaps.map(swap => <li key={swap.from}><strong>{swap.from}:</strong> {swap.to}</li>)}
                            </ul>
                        </details>
                        <details className="bg-gray-50 dark:bg-gray-900/50 p-3 rounded-lg open:bg-primary/10 dark:open:bg-primary/20 transition-colors">
                            <summary className="font-semibold cursor-pointer">Meal Timing Tips</summary>
                            <ul className="mt-2 text-sm text-gray-600 dark:text-gray-400 list-disc list-inside space-y-1">
                                {guideData.mealTips.timing.map(tip => <li key={tip}>{tip}</li>)}
                            </ul>
                        </details>
                    </div>
                </div>
            </Section>
            
            {/* 4. Food Logging Guide */}
            <Section title="How to Log Your Food" icon={<BookOpenIcon className="h-7 w-7 text-blue-500" />}>
                <div className="space-y-4">
                    {guideData.loggingGuide.map((step, index) => (
                         <div key={index} className="flex items-start gap-4">
                            <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-primary text-white font-bold rounded-full">{index + 1}</div>
                            <div>
                                <h4 className="font-semibold text-gray-800 dark:text-gray-200">{step.method}</h4>
                                <p className="text-sm text-gray-600 dark:text-gray-400">{step.tip}</p>
                            </div>
                        </div>
                    ))}
                </div>
                 <p className="text-center text-sm font-semibold text-gray-500 dark:text-gray-400 mt-6 bg-yellow-100 dark:bg-yellow-900/50 p-3 rounded-md">
                    Always log beverages, sauces, and snacks for the most accurate tracking!
                </p>
                 <div className="text-center mt-4">
                    <button onClick={() => setView('log')} className="font-bold text-primary hover:underline">
                        Log Your First Meal Now &rarr;
                    </button>
                 </div>
            </Section>

            {/* 5. Fitness & Lifestyle Tips */}
            <Section title="Lifestyle & Fitness Tips" icon={<TrophyIcon className="h-7 w-7 text-yellow-500" />}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {guideData.lifestyleTips.map(tip => (
                        <div key={tip.title} className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg">
                            <h4 className="font-semibold text-gray-800 dark:text-gray-200">{tip.title}</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{tip.content}</p>
                        </div>
                    ))}
                </div>
                 <div className="text-center mt-4">
                    <button onClick={() => setView('progress')} className="font-bold text-primary hover:underline">
                        Track Your Progress &rarr;
                    </button>
                 </div>
            </Section>
        </div>
    );
};

export default AppGuide;
