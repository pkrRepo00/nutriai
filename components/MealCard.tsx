
import React from 'react';
import { MealPlanItem } from '../types';
import { ChevronDownIcon } from './icons';

interface MealCardProps {
    title: string;
    meal: MealPlanItem;
}

const MealCard: React.FC<MealCardProps> = ({ title, meal }) => {
    const totalMacros = meal.protein + meal.carbs + meal.fat;
    const proteinPercent = totalMacros > 0 ? (meal.protein / totalMacros) * 100 : 0;
    const carbsPercent = totalMacros > 0 ? (meal.carbs / totalMacros) * 100 : 0;
    const fatPercent = totalMacros > 0 ? (meal.fat / totalMacros) * 100 : 0;

    const micronutrients = { ...meal.vitamins, ...meal.minerals };
    const hasMicros = Object.keys(micronutrients).length > 0;

    return (
        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl flex flex-col h-full shadow-md">
            <div className="flex-grow">
                <h4 className="font-bold text-lg text-primary">{title}</h4>
                <p className="font-semibold text-gray-800 dark:text-gray-200">{meal.name}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{meal.description}</p>
                
                <div className="flex items-baseline justify-between mb-3">
                    <span className="text-3xl font-bold text-gray-900 dark:text-white">{Math.round(meal.calories)}</span>
                    <span className="text-gray-500 dark:text-gray-400 font-semibold">kcal</span>
                </div>

                {/* Macro Breakdown */}
                <div className="space-y-1.5 mb-4">
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 flex overflow-hidden">
                        <div className="bg-red-500 h-2" style={{ width: `${proteinPercent}%` }} title={`Protein: ${meal.protein.toFixed(1)}g`}></div>
                        <div className="bg-blue-500 h-2" style={{ width: `${carbsPercent}%` }} title={`Carbs: ${meal.carbs.toFixed(1)}g`}></div>
                        <div className="bg-yellow-500 h-2" style={{ width: `${fatPercent}%` }} title={`Fat: ${meal.fat.toFixed(1)}g`}></div>
                    </div>
                    <div className="flex justify-between text-xs font-medium text-gray-600 dark:text-gray-400">
                        <span><span className="text-red-500">■</span> P: {meal.protein.toFixed(0)}g</span>
                        <span><span className="text-blue-500">■</span> C: {meal.carbs.toFixed(0)}g</span>
                        <span><span className="text-yellow-500">■</span> F: {meal.fat.toFixed(0)}g</span>
                    </div>
                </div>
            </div>

            {/* Micronutrients Accordion */}
            {hasMicros && (
                <details className="group mb-3">
                    <summary className="cursor-pointer text-sm font-semibold text-gray-500 dark:text-gray-400 hover:text-primary transition-colors list-none flex justify-between items-center">
                        <span>Vitamins & Minerals</span>
                        <ChevronDownIcon className="h-5 w-5 transform group-open:rotate-180 transition-transform" />
                    </summary>
                    <ul className="mt-2 text-xs text-gray-600 dark:text-gray-300 space-y-1 pl-2 border-l-2 border-gray-200 dark:border-gray-600 max-h-24 overflow-y-auto">
                        {Object.entries(micronutrients).map(([name, detail]) => (
                            <li key={name} className="truncate">{name}: {detail.amount.toFixed(1)}{detail.unit}</li>
                        ))}
                    </ul>
                </details>
            )}

            {/* Recipe Accordion */}
            {(meal.ingredients?.length > 0 || meal.instructions?.length > 0) && (
                <details className="group">
                    <summary className="cursor-pointer text-sm font-semibold text-gray-500 dark:text-gray-400 hover:text-primary transition-colors list-none flex justify-between items-center">
                        <span>Show Recipe</span>
                        <ChevronDownIcon className="h-5 w-5 transform group-open:rotate-180 transition-transform" />
                    </summary>
                    <div className="mt-3 text-sm text-gray-700 dark:text-gray-300 space-y-3">
                        <div>
                            <h5 className="font-bold mb-1">Ingredients</h5>
                            <ul className="list-disc list-inside space-y-1 text-xs">
                                {meal.ingredients.map((item, i) => <li key={i}>{item}</li>)}
                            </ul>
                        </div>
                         <div>
                            <h5 className="font-bold mb-1">Instructions</h5>
                            <ol className="list-decimal list-inside space-y-1 text-xs">
                                {meal.instructions.map((step, i) => <li key={i}>{step}</li>)}
                            </ol>
                        </div>
                    </div>
                </details>
            )}
        </div>
    );
};

export default MealCard;
