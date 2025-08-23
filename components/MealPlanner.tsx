
import React, { useState } from 'react';
import { MealPlan, MacroGoals } from '../types';
import { generateMealPlan } from '../services/planningService';
import { useAppStore } from '../store/useAppStore';

import { ClipboardDocumentListIcon, SpinnerIcon, HeartIcon } from './icons';
import MealPlanSummary from './MealPlanSummary';
import MealCard from './MealCard';
import SavePlanModal from './SavePlanModal';

interface MealPlannerProps {
    calorieGoal: number;
    macroGoals: MacroGoals;
}

const MealPlanner: React.FC<MealPlannerProps> = ({ calorieGoal, macroGoals }) => {
    const [plan, setPlan] = useState<MealPlan | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [userQuery, setUserQuery] = useState('');
    const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);
    const addToast = useAppStore(state => state.addToast);
    const saveMealPlan = useAppStore(state => state.actions.saveMealPlan);

    const handleGeneratePlan = async () => {
        setIsLoading(true);
        setPlan(null);
        try {
            const newPlan = await generateMealPlan(calorieGoal, macroGoals, userQuery);
            setPlan(newPlan);
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
            addToast(errorMessage, 'error');
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleSavePlan = (name: string) => {
        if (plan) {
            saveMealPlan(plan, name);
            setIsSaveModalOpen(false);
        }
    }
    
    return (
        <div className="bg-white dark:bg-gray-800/50 p-6 rounded-3xl shadow-lg max-w-4xl mx-auto space-y-6">
            <SavePlanModal 
                isVisible={isSaveModalOpen}
                onClose={() => setIsSaveModalOpen(false)}
                onSave={handleSavePlan}
            />
            <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">AI Meal Planner</h2>
                <p className="text-gray-500 dark:text-gray-400 mt-1">
                    Get a personalized meal plan for your goals: ~{calorieGoal} kcal
                </p>
                
                <div className="mt-4 max-w-lg mx-auto">
                    <label htmlFor="meal-plan-query" className="sr-only">Meal Plan Preferences</label>
                    <input
                        type="text"
                        id="meal-plan-query"
                        value={userQuery}
                        onChange={(e) => setUserQuery(e.target.value)}
                        placeholder="Any preferences? (e.g., vegetarian, high-protein)"
                        className="w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-full focus:ring-2 focus:ring-primary/50 focus:border-primary dark:focus:border-primary outline-none transition-all"
                        disabled={isLoading}
                    />
                </div>

                <button
                    onClick={handleGeneratePlan}
                    disabled={isLoading || calorieGoal === 0}
                    className="mt-4 inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary hover:bg-primary-600 text-white font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-primary/40 focus:outline-none focus:ring-4 focus:ring-primary/50 disabled:bg-gray-400"
                >
                    {isLoading ? (
                        <>
                            <SpinnerIcon className="h-5 w-5 animate-spin" />
                            <span>Generating Plan...</span>
                        </>
                    ) : (
                        <>
                            <ClipboardDocumentListIcon className="h-5 w-5" />
                            <span>Generate Today's Meal Plan</span>
                        </>
                    )}
                </button>
                 {calorieGoal === 0 && <p className="text-xs text-red-500 mt-2">Please set up your profile in settings to generate a plan.</p>}
            </div>
            
            {isLoading && (
                 <div className="space-y-4 animate-pulse">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[...Array(4)].map((_, i) => (
                            <div key={i} className="bg-gray-200 dark:bg-gray-700 p-4 rounded-xl space-y-3 h-64">
                                <div className="h-5 w-1/3 bg-gray-300 dark:bg-gray-600 rounded"></div>
                                <div className="h-4 w-3/4 bg-gray-300 dark:bg-gray-600 rounded"></div>
                                <div className="h-3 w-full bg-gray-300 dark:bg-gray-600 rounded"></div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
            
            {plan && (
                <div className="animate-fade-in-scale-up">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <MealCard title="Breakfast" meal={plan.breakfast} />
                        <MealCard title="Lunch" meal={plan.lunch} />
                        <MealCard title="Dinner" meal={plan.dinner} />
                        <MealCard title="Snacks" meal={plan.snacks} />
                    </div>

                    <MealPlanSummary plan={plan} macroGoals={macroGoals} calorieGoal={calorieGoal} />

                    <div className="mt-6 text-center">
                        <button 
                            onClick={() => setIsSaveModalOpen(true)}
                            className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-100 hover:bg-red-200 dark:bg-red-900/50 dark:hover:bg-red-900 text-red-700 dark:text-red-300 font-semibold rounded-full transition-colors"
                        >
                            <HeartIcon className="h-5 w-5" />
                            <span>Save This Plan</span>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MealPlanner;
