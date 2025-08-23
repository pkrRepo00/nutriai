import React, { useState } from 'react';
import { LoggedFood, MealType, mealTypes } from '../types';
import { TrashIcon, PlusCircleIcon } from './icons';

interface FoodLogProps {
  loggedFoods: LoggedFood[];
  onDeleteFood: (id: number) => void;
  onClearLog: () => void;
  selectedDate: Date;
  onSetTargetMeal: (mealType: MealType) => void;
}

const FoodLog: React.FC<FoodLogProps> = ({ loggedFoods, onDeleteFood, onClearLog, selectedDate, onSetTargetMeal }) => {
  const [deletingItemId, setDeletingItemId] = useState<number | null>(null);
  
  const groupedFoods = loggedFoods.reduce((acc, food) => {
    (acc[food.mealType] = acc[food.mealType] || []).push(food);
    return acc;
  }, {} as Record<MealType, LoggedFood[]>);
  
  const hasFoods = loggedFoods.length > 0;

  const isToday = new Date().toDateString() === selectedDate.toDateString();
  const title = isToday ? "Today's Log" : `Log for ${selectedDate.toLocaleDateString()}`;

  const handleAddClick = (mealType: MealType) => {
    onSetTargetMeal(mealType);
  };

  const handleDeleteClick = (id: number) => {
    setDeletingItemId(id);
  };
  
  const handleAnimationEnd = (id: number) => {
    if (id === deletingItemId) {
        onDeleteFood(id);
        setDeletingItemId(null);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800/50 p-6 rounded-3xl shadow-lg h-full">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">{title}</h2>
        {hasFoods && (
             <button
             onClick={onClearLog}
             className="flex items-center gap-2 px-3 py-1 text-sm bg-red-100 hover:bg-red-200 dark:bg-red-900/50 dark:hover:bg-red-900 text-red-700 dark:text-red-300 font-semibold rounded-md transition-colors"
           >
             <TrashIcon className="h-4 w-4" />
             <span>Clear</span>
           </button>
        )}
      </div>

      <div className="space-y-6">
        {mealTypes.map(mealType => {
          const foodsForMeal = groupedFoods[mealType] || [];
          const mealCalories = foodsForMeal.reduce((sum, food) => sum + food.calories, 0);

          return (
            <div key={mealType}>
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">{mealType}</h3>
                {mealCalories > 0 && <span className="font-semibold text-sm text-gray-500 dark:text-gray-400">{Math.round(mealCalories)} kcal</span>}
              </div>
              
              <div className="space-y-2">
                {foodsForMeal.length > 0 ? (
                    <ul className="space-y-2">
                        {foodsForMeal.map(food => (
                            <li 
                                key={food.id} 
                                onAnimationEnd={() => handleAnimationEnd(food.id)}
                                className={`flex justify-between items-start p-3 bg-gray-50 dark:bg-gray-800 rounded-lg transition-opacity duration-300 ${deletingItemId === food.id ? 'animate-shrink-and-fade-out' : 'animate-fade-in-scale-up'}`}
                            >
                                <div className="flex-grow">
                                    <p className="font-medium text-gray-800 dark:text-gray-200 capitalize flex items-center gap-2">
                                      <span>{food.foodName}</span>
                                      {food.isEstimate && <span className="text-xs font-semibold px-1.5 py-0.5 bg-yellow-200 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-200 rounded-md">Est.</span>}
                                    </p>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                    {Math.round(food.calories)} kcal &bull; P:{Math.round(food.protein)} C:{Math.round(food.carbs)} F:{Math.round(food.fat)}
                                    </p>
                                </div>
                                <button 
                                    onClick={() => handleDeleteClick(food.id)}
                                    className="ml-2 p-2 flex-shrink-0 text-gray-400 hover:text-red-500 rounded-full hover:bg-red-100 dark:hover:bg-red-900/50 transition-colors"
                                    aria-label={`Delete ${food.foodName}`}
                                >
                                    <TrashIcon className="h-5 w-5" />
                                </button>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-sm text-center text-gray-400 dark:text-gray-500 py-2 italic">
                        {isToday ? `Log your ${mealType.toLowerCase()} to see it here.` : `No entries for ${mealType}.`}
                    </p>
                )}
                <button onClick={() => handleAddClick(mealType)} className="w-full flex items-center justify-center gap-2 py-2.5 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-primary/5 hover:border-primary/50 hover:text-primary dark:hover:bg-primary/10 transition-colors duration-200" aria-label={`Add food to ${mealType}`}>
                    <PlusCircleIcon className="h-5 w-5" />
                    <span>Add Food</span>
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  );
};

export default FoodLog;