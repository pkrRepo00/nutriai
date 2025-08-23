
import React from 'react';
import { useAppStore } from '../store/useAppStore';
import { MealPlanItem } from '../types';
import MealCard from './MealCard';
import { TrashIcon, BookmarkSquareIcon, ChevronDownIcon } from './icons';

const SavedPlans: React.FC = () => {
    const savedPlans = useAppStore(state => state.savedMealPlans);
    const { deleteSavedMealPlan } = useAppStore(state => state.actions);

    if (savedPlans.length === 0) {
        return (
            <div className="bg-white dark:bg-gray-800/50 p-6 rounded-3xl shadow-lg max-w-4xl mx-auto text-center">
                <BookmarkSquareIcon className="h-16 w-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
                <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">No Saved Plans Yet</h2>
                <p className="text-gray-500 dark:text-gray-400 mt-2">
                    Head over to the 'Plan' tab, generate a meal plan you like, and save it to see it here!
                </p>
            </div>
        );
    }
    
    return (
        <div className="bg-white dark:bg-gray-800/50 p-6 rounded-3xl shadow-lg max-w-4xl mx-auto space-y-4">
            <h2 className="text-2xl font-bold text-center mb-4 text-gray-800 dark:text-gray-200">Your Saved Meal Plans</h2>
            {savedPlans.map(plan => (
                <details key={plan.id} className="group bg-gray-50 dark:bg-gray-800 p-4 rounded-xl transition-colors open:bg-primary/5 dark:open:bg-primary/20">
                    <summary className="cursor-pointer font-semibold text-lg text-gray-800 dark:text-gray-200 list-none flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <ChevronDownIcon className="h-5 w-5 transform group-open:rotate-180 transition-transform" />
                            <span>{plan.name}</span>
                        </div>
                        <button 
                            onClick={(e) => {
                                e.preventDefault(); // Prevent accordion from toggling
                                if (window.confirm(`Are you sure you want to delete "${plan.name}"?`)) {
                                    deleteSavedMealPlan(plan.id);
                                }
                            }}
                            className="p-2 text-gray-400 hover:text-red-500 rounded-full hover:bg-red-100 dark:hover:bg-red-900/50 transition-colors"
                            aria-label={`Delete ${plan.name}`}
                        >
                            <TrashIcon className="h-5 w-5" />
                        </button>
                    </summary>
                    <div className="mt-4 border-t border-gray-200 dark:border-gray-700 pt-4">
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <MealCard title="Breakfast" meal={plan.breakfast} />
                            <MealCard title="Lunch" meal={plan.lunch} />
                            <MealCard title="Dinner" meal={plan.dinner} />
                            <MealCard title="Snacks" meal={plan.snacks} />
                        </div>
                    </div>
                </details>
            ))}
        </div>
    );
};

export default SavedPlans;
