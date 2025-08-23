
import React, { useMemo } from 'react';
import { MealPlan, MacroGoals, NutrientDetail } from '../types';
import { ChartPieIcon } from './icons';

interface MealPlanSummaryProps {
    plan: MealPlan;
    macroGoals: MacroGoals;
    calorieGoal: number;
}

interface MacroProgressProps {
    label: string;
    consumed: number;
    goal: number;
    color: string;
    unit?: string;
}

const MacroProgress: React.FC<MacroProgressProps> = ({ label, consumed, goal, color, unit = 'g' }) => {
    const progress = goal > 0 ? (consumed / goal) * 100 : 0;
    const displayProgress = Math.min(progress, 100);

    return (
        <div>
            <div className="flex justify-between items-center mb-1 text-sm">
                <span className="font-semibold text-gray-800 dark:text-gray-200">{label}</span>
                <span className="text-gray-600 dark:text-gray-400">{consumed.toFixed(0)}{unit} / {goal}{unit}</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                <div 
                    className="h-2.5 rounded-full transition-all duration-500"
                    style={{ width: `${displayProgress}%`, backgroundColor: color }}
                ></div>
            </div>
        </div>
    );
};

const MealPlanSummary: React.FC<MealPlanSummaryProps> = ({ plan, macroGoals, calorieGoal }) => {
    const { macroTotals, microTotals } = useMemo(() => {
        const macros = { protein: 0, carbs: 0, fat: 0 };
        const micros: Record<string, NutrientDetail> = {};
        
        const meals = [plan.breakfast, plan.lunch, plan.dinner, plan.snacks];
        for (const meal of meals) {
            macros.protein += meal.protein;
            macros.carbs += meal.carbs;
            macros.fat += meal.fat;
            
            const mealMicros = { ...meal.vitamins, ...meal.minerals };
            for (const [name, detail] of Object.entries(mealMicros)) {
                if (!micros[name]) {
                    micros[name] = { amount: 0, unit: detail.unit };
                }
                micros[name].amount += detail.amount;
            }
        }
        return { macroTotals: macros, microTotals: micros };
    }, [plan]);

    const sortedMicros = Object.entries(microTotals).sort((a, b) => a[0].localeCompare(b[0]));

    return (
        <div className="mt-8 bg-gray-50 dark:bg-gray-800 p-6 rounded-xl shadow-md">
            <h3 className="text-xl font-bold text-center mb-4 flex items-center justify-center gap-2 text-gray-800 dark:text-gray-200">
                <ChartPieIcon className="h-6 w-6 text-primary" />
                <span>Today's Plan Summary</span>
            </h3>

            <div className="text-center mb-6 bg-white dark:bg-gray-900/50 p-4 rounded-lg">
                 <p className="text-lg text-gray-600 dark:text-gray-300">Total Estimated Calories</p>
                 <p className="text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">{Math.round(plan.totalCalories)}</p>
                 <p className="text-sm text-gray-500 dark:text-gray-400">Goal: ~{calorieGoal} kcal</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-3 text-center md:text-left">Macronutrient Breakdown</h4>
                    <div className="space-y-4">
                        <MacroProgress label="Protein" consumed={macroTotals.protein} goal={macroGoals.protein} color="#ef4444" />
                        <MacroProgress label="Carbohydrates" consumed={macroTotals.carbs} goal={macroGoals.carbs} color="#3b82f6" />
                        <MacroProgress label="Fat" consumed={macroTotals.fat} goal={macroGoals.fat} color="#eab308" />
                    </div>
                </div>

                <div>
                    <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-3 text-center md:text-left">Key Vitamins & Minerals</h4>
                    {sortedMicros.length > 0 ? (
                        <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                            {sortedMicros.map(([name, detail]) => (
                                <span key={name} className="bg-primary/10 dark:bg-primary/20 text-primary-800 dark:text-primary-200 text-xs font-semibold px-2.5 py-1 rounded-full">
                                    {name}: {detail.amount.toFixed(1)}{detail.unit}
                                </span>
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-center text-gray-500 dark:text-gray-400 italic">No significant micronutrients were detailed in this plan.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MealPlanSummary;
