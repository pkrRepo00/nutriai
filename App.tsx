
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Theme, FoodItem, LoggedFood, MealType, UserProfile, MacroGoals, BodyMeasurement, Toast, Totals, RdaSet, NutrientDetail, HealthGoal } from './types';
import { getNutritionInfo } from './services/geminiService';
import { getRDAsForUser } from './services/rdaService';
import { useAppStore } from './store/useAppStore';

import QueryInput from './components/QueryInput';
import NutritionCard from './components/NutritionCard';
import Dashboard from './components/Dashboard';
import FoodLog from './components/FoodLog';
import ThemeToggle from './components/ThemeToggle';
import Settings from './components/Settings';
import Login from './components/Login';
import Progress from './components/Progress';
import LogMeasurementModal from './components/LogMeasurementModal';
import MicronutrientReport from './components/MicronutrientReport';
import MealPlanner from './components/MealPlanner';
import Achievements from './components/Achievements';
import AppGuide from './components/AppGuide';
import SavedPlans from './components/SavedPlans';
import { LogoIcon, SettingsIcon, ChevronLeftIcon, ChevronRightIcon, LogoutIcon, ChartBarIcon, BookOpenIcon, DocumentReportIcon, ClipboardDocumentListIcon, TrophyIcon, AcademicCapIcon, BookmarkSquareIcon } from './components/icons';
import NutritionCardSkeleton from './components/NutritionCardSkeleton';
import { ToastContainer } from './components/Toast';

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>('light');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [currentFood, setCurrentFood] = useState<FoodItem | null>(null);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const currentUser = useAppStore(state => state.currentUser);
  const userProfile = useAppStore(state => state.userProfile);
  const loggedFoods = useAppStore(state => state.loggedFoods);
  const measurements = useAppStore(state => state.measurements);
  const isDataLoaded = useAppStore(state => state.isDataLoaded);
  const actions = useAppStore(state => state.actions);
  const unlockedAchievements = useAppStore(state => state.unlockedAchievements);

  const [calorieGoal, setCalorieGoal] = useState<number>(2000);
  const [macroGoals, setMacroGoals] = useState<MacroGoals>({ protein: 150, carbs: 225, fat: 56, fiber: 30 });
  const [rdas, setRdas] = useState<RdaSet | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [targetMeal, setTargetMeal] = useState<MealType>('Breakfast');
  
  const [activeView, setActiveView] = useState<'log' | 'progress' | 'plan' | 'reports' | 'achievements' | 'guide' | 'saved'>('log');
  const [isMeasurementModalOpen, setIsMeasurementModalOpen] = useState<boolean>(false);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback((message: string, type: Toast['type'], duration?: number) => {
    const newToast: Toast = { id: Date.now(), message, type, duration };
    setToasts(prevToasts => [...prevToasts, newToast]);
  }, []);

  const removeToast = (id: number) => {
    setToasts(prevToasts => prevToasts.filter(toast => toast.id !== id));
  };

  useAppStore.setState({ addToast });
  
  // Initialize app state (auth and theme) on first load
  useEffect(() => {
    actions.init();
    const savedTheme = localStorage.getItem('theme') as Theme | null;
    if (savedTheme) {
      setTheme(savedTheme);
    } else {
        const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        setTheme(prefersDark ? 'dark' : 'light');
    }
  }, [actions]);

  // Open settings if a new user logs in and has no profile
  useEffect(() => {
    if (currentUser && !useAppStore.getState().isGuestSession && isDataLoaded && !userProfile) {
      setIsSettingsOpen(true);
      addToast("Welcome! Let's set up your profile to personalize your goals.", 'info');
    }
  }, [currentUser, userProfile, isDataLoaded, addToast]);

  // Update calorie/macro goals and RDAs whenever user profile changes
  useEffect(() => {
    if (userProfile) {
      const { gender, age, weight, height, activityLevel, goal = 'maintenance' } = userProfile;
      let bmr;
      if (gender === 'male') {
        bmr = 10 * weight + 6.25 * height - 5 * age + 5;
      } else {
        bmr = 10 * weight + 6.25 * height - 5 * age - 161;
      }
      
      let tdee = Math.round(bmr * activityLevel);
      
      let proteinPercent = 0.30, carbsPercent = 0.45, fatPercent = 0.25;

      switch (goal) {
        case 'weight-loss':
            tdee -= 300;
            proteinPercent = 0.40;
            carbsPercent = 0.35;
            fatPercent = 0.25;
            break;
        case 'muscle-gain':
            tdee += 300;
            proteinPercent = 0.35;
            carbsPercent = 0.40;
            fatPercent = 0.25;
            break;
        case 'maintenance':
        default:
            // Default percentages are already set
            break;
      }

      setCalorieGoal(tdee);

      setMacroGoals({
        protein: Math.round((tdee * proteinPercent) / 4),
        carbs: Math.round((tdee * carbsPercent) / 4),
        fat: Math.round((tdee * fatPercent) / 9),
        fiber: 30,
      });
      
      setRdas(getRDAsForUser(userProfile));
    } else {
      setCalorieGoal(2000);
      setMacroGoals({ protein: 150, carbs: 225, fat: 56, fiber: 30 });
      setRdas(null);
    }
  }, [userProfile]);

  // Apply theme class and save to local storage
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const handleQuerySubmit = async (query: string) => {
    if (!query) return;
    setIsLoading(true);
    setCurrentFood(null);
    try {
      const nutritionInfo = await getNutritionInfo(query);
      setCurrentFood(nutritionInfo);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred. Please try again.';
      addToast(errorMessage, 'error');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogFood = useCallback((foodItem: FoodItem, mealType: MealType) => {
    const newLoggedFood: LoggedFood = {
      ...foodItem,
      id: Date.now(),
      mealType,
      date: selectedDate.toISOString().split('T')[0],
    };
    actions.addLoggedFood(newLoggedFood);
    setCurrentFood(null); // Close the modal
    const toastMessage = `${foodItem.foodName} logged to ${mealType}! ${foodItem.smartTip || ''}`;
    addToast(toastMessage, 'success', 6000);
  }, [selectedDate, actions, addToast]);

  const handleSetTargetMeal = (mealType: MealType) => {
    setTargetMeal(mealType);
    setActiveView('log');
    setTimeout(() => {
        const input = document.getElementById('food-query-input') as HTMLInputElement | null;
        if (input) {
            input.focus();
            input.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }, 100);
  };

  const isToday = (date: Date): boolean => {
    const today = new Date();
    return date.getDate() === today.getDate() &&
           date.getMonth() === today.getMonth() &&
           date.getFullYear() === today.getFullYear();
  };

  const changeDate = (offset: number) => {
    setSelectedDate(currentDate => {
        const newDate = new Date(currentDate);
        newDate.setDate(newDate.getDate() + offset);
        return newDate;
    });
  };
  
  const formatDateForDisplay = (date: Date): string => {
      if (isToday(date)) return "Today";
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      if (date.toDateString() === yesterday.toDateString()) return "Yesterday";
      return date.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
  };

  const foodsForSelectedDate = useMemo(() => {
    const dateString = selectedDate.toISOString().split('T')[0];
    return loggedFoods.filter(food => food.date === dateString);
  }, [loggedFoods, selectedDate]);
  
  const measurementForToday = useMemo(() => {
    const todayString = new Date().toISOString().split('T')[0];
    return measurements.find(m => m.date === todayString);
  }, [measurements]);

  const totals: Totals = useMemo(() => {
    const initialTotals: Totals = {
      calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0,
      vitamins: {}, minerals: {}
    };

    return foodsForSelectedDate.reduce((acc, food) => {
        acc.calories += food.calories;
        acc.protein += food.protein;
        acc.carbs += food.carbs;
        acc.fat += food.fat;
        acc.fiber += food.fiber;

        for (const [vitamin, detail] of Object.entries(food.vitamins || {})) {
            const nutrientDetail = detail as NutrientDetail;
            if (!acc.vitamins[vitamin]) acc.vitamins[vitamin] = { amount: 0, unit: nutrientDetail.unit };
            acc.vitamins[vitamin].amount += nutrientDetail.amount;
        }
        for (const [mineral, detail] of Object.entries(food.minerals || {})) {
            const nutrientDetail = detail as NutrientDetail;
            if (!acc.minerals[mineral]) acc.minerals[mineral] = { amount: 0, unit: nutrientDetail.unit };
            acc.minerals[mineral].amount += nutrientDetail.amount;
        }
        
        return acc;
    }, initialTotals);
  }, [foodsForSelectedDate]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  if (!currentUser) {
    return <Login />;
  }

  const navItems = [
    { id: 'log', label: 'Daily Log', icon: BookOpenIcon },
    { id: 'progress', label: 'Progress', icon: ChartBarIcon },
    { id: 'plan', label: 'Plan', icon: ClipboardDocumentListIcon },
    { id: 'saved', label: 'Saved', icon: BookmarkSquareIcon },
    { id: 'reports', label: 'Reports', icon: DocumentReportIcon },
    { id: 'achievements', label: 'Achievements', icon: TrophyIcon },
    { id: 'guide', label: 'Guide', icon: AcademicCapIcon },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-sans transition-colors duration-300">
      <ToastContainer toasts={toasts} onDismiss={removeToast} />
      <header className="bg-white dark:bg-gray-800/50 backdrop-blur-sm shadow-sm sticky top-0 z-20">
        <nav className="container mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <LogoIcon className="h-8 w-8 text-primary" />
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
              NutriAI
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <button
                onClick={() => setIsSettingsOpen(true)}
                className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary dark:focus:ring-offset-gray-800 transition-colors"
                aria-label="Open settings"
            >
                <SettingsIcon className="h-6 w-6" />
            </button>
            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
             <button
                onClick={actions.logout}
                className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary dark:focus:ring-offset-gray-800 transition-colors"
                aria-label="Logout"
            >
                <LogoutIcon className="h-6 w-6" />
            </button>
          </div>
        </nav>
      </header>
      
      <Settings 
        isVisible={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />
      
      <LogMeasurementModal 
        isVisible={isMeasurementModalOpen}
        onClose={() => setIsMeasurementModalOpen(false)}
        onSave={(data) => {
            actions.saveMeasurement(data);
            setIsMeasurementModalOpen(false);
            addToast('Measurements saved!', 'success');
        }}
        existingMeasurement={measurementForToday}
      />

      {isLoading && <NutritionCardSkeleton />}

      {currentFood && !isLoading && (
        <NutritionCard
          foodItem={currentFood}
          onLogFood={handleLogFood}
          onClose={() => setCurrentFood(null)}
          initialMealType={targetMeal}
        />
      )}

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-7xl mx-auto">
          {activeView === 'log' && (
            <>
              <div className="max-w-4xl mx-auto">
                  <p className="text-center text-gray-600 dark:text-gray-400 mb-6">
                    Describe your meal or use the camera to get instant nutritional analysis.
                  </p>
                  <QueryInput onSubmit={handleQuerySubmit} isLoading={isLoading} addToast={addToast} />
              </div>
               <div className="flex items-center justify-between my-8 max-w-4xl mx-auto p-3 bg-white dark:bg-gray-800/50 rounded-xl shadow-md">
                <button onClick={() => changeDate(-1)} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors" aria-label="Previous day">
                  <ChevronLeftIcon className="h-6 w-6" />
                </button>
                <div className="text-center">
                  <span className="text-lg font-bold text-gray-800 dark:text-gray-200">{formatDateForDisplay(selectedDate)}</span>
                  {!isToday(selectedDate) && (
                    <button onClick={() => setSelectedDate(new Date())} className="ml-2 text-sm text-primary hover:underline">
                      (Go to Today)
                    </button>
                  )}
                </div>
                <button onClick={() => changeDate(1)} disabled={isToday(selectedDate)} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors" aria-label="Next day">
                  <ChevronRightIcon className="h-6 w-6" />
                </button>
              </div>
            </>
          )}


          {/* View Toggles */}
          <div className="max-w-5xl mx-auto mb-8">
              <div className="flex justify-center border-b border-gray-200 dark:border-gray-700 flex-wrap">
                  {navItems.map(item => (
                       <button 
                        key={item.id}
                        onClick={() => setActiveView(item.id as any)} 
                        className={`flex items-center gap-2 px-4 py-3 font-semibold border-b-2 transition-colors ${activeView === item.id ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:border-gray-300 dark:hover:border-gray-600 hover:text-gray-700 dark:hover:text-gray-300'}`}
                      >
                        <item.icon className="h-5 w-5"/>
                        <span>{item.label}</span>
                      </button>
                  ))}
              </div>
          </div>

          {activeView === 'log' && (
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
              <div className="lg:col-span-3">
                <Dashboard totals={totals} calorieGoal={calorieGoal} macroGoals={macroGoals} selectedDate={selectedDate} />
              </div>
              <div className="lg:col-span-2">
                <FoodLog 
                  loggedFoods={foodsForSelectedDate} 
                  onDeleteFood={(id) => {
                      actions.deleteLoggedFood(id);
                      addToast('Food item removed.', 'success');
                  }}
                  onClearLog={() => {
                      actions.clearLogForDate(selectedDate);
                      addToast(`Log for ${formatDateForDisplay(selectedDate)} cleared.`, 'success');
                  }}
                  selectedDate={selectedDate}
                  onSetTargetMeal={handleSetTargetMeal}
                />
              </div>
            </div>
          )}

          {activeView === 'progress' && (
              <Progress measurements={measurements} onLogMeasurement={() => setIsMeasurementModalOpen(true)} />
          )}

          {activeView === 'plan' && (
            <MealPlanner calorieGoal={calorieGoal} macroGoals={macroGoals} />
          )}

          {activeView === 'saved' && (
            <SavedPlans />
          )}

          {activeView === 'reports' && (
            <MicronutrientReport totals={totals} rdas={rdas} loggedFoods={loggedFoods} />
          )}
          
          {activeView === 'achievements' && (
            <Achievements unlockedAchievementIds={unlockedAchievements} />
          )}

          {activeView === 'guide' && (
            <AppGuide setView={setActiveView} />
          )}

        </div>
      </main>
      
      <footer className="text-center py-6 text-sm text-gray-500 dark:text-gray-400">
          <p>Powered by Google Gemini. Built with React & Tailwind CSS.</p>
      </footer>
    </div>
  );
};

export default App;
