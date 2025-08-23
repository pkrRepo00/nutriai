
export type Theme = 'light' | 'dark';

export interface NutrientDetail {
  amount: number;
  unit: string;
}

export interface FoodItem {
  foodName: string;
  quantity: number;
  unit: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  vitamins: Record<string, NutrientDetail>;
  minerals: Record<string, NutrientDetail>;
  smartTip?: string;
  isEstimate?: boolean;
}

export const mealTypes = ['Breakfast', 'Lunch', 'Dinner', 'Snacks'] as const;
export type MealType = typeof mealTypes[number];

export interface LoggedFood extends FoodItem {
  id: number;
  mealType: MealType;
  date: string; // YYYY-MM-DD format
}

export interface Totals {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  vitamins: Record<string, NutrientDetail>;
  minerals: Record<string, NutrientDetail>;
}

export interface MacroGoals {
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
}

export interface BodyMeasurement {
  date: string; // YYYY-MM-DD
  weight: number; // in kg
  belly?: number; // in cm
  biceps?: number; // in cm
}

export interface Toast {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info' | 'achievement';
  duration?: number;
}


// New types for BMR/TDEE Calculation
export type Gender = 'male' | 'female';
export type LifeStage = 'standard' | 'pregnant' | 'lactating';

export const activityLevels = [
    { value: 1.2, label: 'Sedentary (little or no exercise)' },
    { value: 1.375, label: 'Lightly active (1-3 days/week)' },
    { value: 1.55, label: 'Moderately active (3-5 days/week)' },
    { value: 1.725, label: 'Very active (6-7 days/week)' },
    { value: 1.9, label: 'Extra active (very hard exercise & physical job)' },
] as const;

export type ActivityLevel = typeof activityLevels[number]['value'];

export type HealthGoal = 'maintenance' | 'weight-loss' | 'muscle-gain';

export interface UserProfile {
  gender: Gender;
  age: number; // years
  weight: number; // kg
  height: number; // cm
  activityLevel: ActivityLevel;
  lifeStage?: LifeStage;
  goal?: HealthGoal;
}

// RDA Types
export interface Rda {
  amount: number;
  unit: string;
}

export interface RdaSet {
  vitamins: Record<string, Rda>;
  minerals: Record<string, Rda>;
}

// Gamification Types
export interface Achievement {
    id: string;
    name: string;
    description: string;
}

// Meal Plan Types
export interface MealPlanItem {
    name: string;
    calories: number;
    description: string;
    protein: number;
    carbs: number;
    fat: number;
    vitamins: Record<string, NutrientDetail>;
    minerals: Record<string, NutrientDetail>;
    ingredients: string[];
    instructions: string[];
}

export interface MealPlan {
    breakfast: MealPlanItem;
    lunch: MealPlanItem;
    dinner: MealPlanItem;
    snacks: MealPlanItem;
    totalCalories: number;
}

export interface SavedMealPlan extends MealPlan {
    id: number;
    name: string;
}
