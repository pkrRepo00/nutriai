
import React, { useState, useEffect } from 'react';
import { FoodItem, MealType, mealTypes } from '../types';
import { LogIcon, CloseIcon } from './icons';

interface NutritionCardProps {
  foodItem: FoodItem;
  onLogFood: (foodItem: FoodItem, mealType: MealType) => void;
  onClose: () => void;
  initialMealType: MealType;
}

const NutritionInfoItem: React.FC<{ label: string; value: string | number; unit: string; colorClass: string;}> = ({ label, value, unit, colorClass }) => (
    <div className={`flex flex-col items-center justify-center p-3 rounded-lg ${colorClass}`}>
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</span>
        <span className="text-xl font-bold text-gray-900 dark:text-white">{typeof value === 'number' ? Math.round(value) : value}</span>
        <span className="text-xs text-gray-500 dark:text-gray-400">{unit}</span>
    </div>
);


const NutritionCard: React.FC<NutritionCardProps> = ({ foodItem, onLogFood, onClose, initialMealType }) => {
  const [selectedMeal, setSelectedMeal] = useState<MealType>(initialMealType);
  
  useEffect(() => {
    setSelectedMeal(initialMealType);
  }, [initialMealType]);

  const handleLogClick = () => {
    onLogFood(foodItem, selectedMeal);
  };
  
  const nutrientColors = {
    protein: "bg-red-100 dark:bg-red-900/50",
    carbs: "bg-blue-100 dark:bg-blue-900/50",
    fat: "bg-yellow-100 dark:bg-yellow-900/50",
    fiber: "bg-green-100 dark:bg-green-900/50",
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 flex items-center justify-center p-4 animate-fade-in" role="dialog" aria-modal="true">
      <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 w-full max-w-md">
        <button 
            onClick={onClose} 
            className="absolute top-3 right-3 p-2 text-gray-400 hover:text-gray-600 dark:hover:text-white rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label="Close nutrition card"
        >
            <CloseIcon className="h-6 w-6" />
        </button>

        <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-primary capitalize">{foodItem.foodName}</h2>
            <p className="text-gray-500 dark:text-gray-400">{foodItem.quantity} {foodItem.unit}</p>
        </div>
        
        <div className="text-center mb-6">
            <p className="text-lg text-gray-600 dark:text-gray-300">Total Calories</p>
            <p className="text-6xl font-extrabold text-gray-900 dark:text-white tracking-tight">{Math.round(foodItem.calories)}</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <NutritionInfoItem label="Protein" value={foodItem.protein} unit="g" colorClass={nutrientColors.protein} />
            <NutritionInfoItem label="Carbs" value={foodItem.carbs} unit="g" colorClass={nutrientColors.carbs} />
            <NutritionInfoItem label="Fat" value={foodItem.fat} unit="g" colorClass={nutrientColors.fat} />
            <NutritionInfoItem label="Fiber" value={foodItem.fiber} unit="g" colorClass={nutrientColors.fiber} />
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 mt-6">
            <select
            value={selectedMeal}
            onChange={(e) => setSelectedMeal(e.target.value as MealType)}
            className="w-full sm:w-auto flex-grow px-4 py-3 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary/50 focus:border-primary dark:focus:border-primary outline-none transition-all"
            >
            {mealTypes.map(meal => (
                <option key={meal} value={meal}>Log to {meal}</option>
            ))}
            </select>
            <button
            onClick={handleLogClick}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-primary hover:bg-primary-600 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-primary/40 focus:outline-none focus:ring-4 focus:ring-primary/50"
            >
            <LogIcon className="h-5 w-5" />
            <span>Add to Daily Log</span>
            </button>
        </div>
      </div>
    </div>
  );
};

export default NutritionCard;
