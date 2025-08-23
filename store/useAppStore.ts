
import { create } from 'zustand';
import { UserProfile, LoggedFood, BodyMeasurement, Toast, MealPlan, SavedMealPlan } from '../types';
import { getCurrentUser, logout as authLogout } from '../services/authService';
import { checkAndUnlockAchievements } from '../services/achievementService';

interface AppState {
    currentUser: string | null;
    isGuestSession: boolean;
    userProfile: UserProfile | null;
    loggedFoods: LoggedFood[];
    measurements: BodyMeasurement[];
    unlockedAchievements: string[]; // List of achievement IDs
    savedMealPlans: SavedMealPlan[];
    isDataLoaded: boolean;
    addToast: (message: string, type: Toast['type'], duration?: number) => void;
    actions: {
        init: () => void;
        login: (user: string) => void;
        logout: () => void;
        startGuestSession: () => void;
        saveUserProfile: (profile: UserProfile) => void;
        addLoggedFood: (food: LoggedFood) => void;
        deleteLoggedFood: (id: number) => void;
        clearLogForDate: (date: Date) => void;
        saveMeasurement: (data: Omit<BodyMeasurement, 'date'>) => void;
        saveMealPlan: (plan: MealPlan, name: string) => void;
        deleteSavedMealPlan: (id: number) => void;
    };
}

const useAppStore = create<AppState>((set, get) => ({
    currentUser: null,
    isGuestSession: false,
    userProfile: null,
    loggedFoods: [],
    measurements: [],
    unlockedAchievements: [],
    savedMealPlans: [],
    isDataLoaded: false,
    addToast: () => {}, // Placeholder, will be replaced in App.tsx
    actions: {
        init: () => {
            const user = getCurrentUser();
            if (user) {
                get().actions.login(user);
            }
        },
        login: (user: string) => {
            set({ isDataLoaded: false, currentUser: user, isGuestSession: false });
            
            const profileKey = `nutriai_userProfile_${user}`;
            const foodsKey = `nutriai_loggedFoods_${user}`;
            const measurementsKey = `nutriai_measurements_${user}`;
            const achievementsKey = `nutriai_achievements_${user}`;
            const savedPlansKey = `nutriai_savedPlans_${user}`;
            
            const savedProfile = localStorage.getItem(profileKey);
            const savedFoods = localStorage.getItem(foodsKey);
            const savedMeasurements = localStorage.getItem(measurementsKey);
            const savedAchievements = localStorage.getItem(achievementsKey);
            const savedPlans = localStorage.getItem(savedPlansKey);

            set({
                userProfile: savedProfile ? JSON.parse(savedProfile) : null,
                loggedFoods: savedFoods ? JSON.parse(savedFoods) : [],
                measurements: savedMeasurements ? JSON.parse(savedMeasurements) : [],
                unlockedAchievements: savedAchievements ? JSON.parse(savedAchievements) : [],
                savedMealPlans: savedPlans ? JSON.parse(savedPlans) : [],
                isDataLoaded: true
            });
        },
        logout: () => {
            const { isGuestSession } = get();
            if (!isGuestSession) {
                authLogout();
            }
            set({
                currentUser: null,
                isGuestSession: false,
                userProfile: null,
                loggedFoods: [],
                measurements: [],
                unlockedAchievements: [],
                savedMealPlans: [],
            });
        },
        startGuestSession: () => {
            set({
                currentUser: 'guest',
                isGuestSession: true,
                userProfile: null,
                loggedFoods: [],
                measurements: [],
                unlockedAchievements: [],
                savedMealPlans: [],
                isDataLoaded: true,
            });
        },
        saveUserProfile: (profile: UserProfile) => {
            const { currentUser, isGuestSession } = get();
            set({ userProfile: profile });
            if (currentUser && !isGuestSession) {
                localStorage.setItem(`nutriai_userProfile_${currentUser}`, JSON.stringify(profile));
            }
            // Check for achievements after saving profile
            get().actions.addLoggedFood({} as LoggedFood); // Trigger achievement check from a common action
        },
        addLoggedFood: (food: LoggedFood) => {
            const { currentUser, isGuestSession, loggedFoods } = get();
            const updatedFoods = food.id ? [...loggedFoods, food] : loggedFoods;
            set({ loggedFoods: updatedFoods });
            if (currentUser && !isGuestSession && food.id) {
                localStorage.setItem(`nutriai_loggedFoods_${currentUser}`, JSON.stringify(updatedFoods));
            }
            
            // Post-action achievement check
            const { userProfile, measurements, unlockedAchievements, addToast } = get();
            const newAchievements = checkAndUnlockAchievements({
                loggedFoods: updatedFoods,
                measurements,
                userProfile,
                unlockedAchievementIds: unlockedAchievements
            });
            
            if (newAchievements.length > 0) {
                const newAchievementIds = newAchievements.map(a => a.id);
                const updatedAchievementList = [...unlockedAchievements, ...newAchievementIds];
                set({ unlockedAchievements: updatedAchievementList });
                if (currentUser && !isGuestSession) {
                    localStorage.setItem(`nutriai_achievements_${currentUser}`, JSON.stringify(updatedAchievementList));
                }
                newAchievements.forEach(ach => {
                    addToast(`🏆 Achievement Unlocked: ${ach.name}!`, 'achievement', 8000);
                });
            }
        },
        deleteLoggedFood: (id: number) => {
            const { currentUser, isGuestSession, loggedFoods } = get();
            const updatedFoods = loggedFoods.filter(food => food.id !== id);
            set({ loggedFoods: updatedFoods });
            if (currentUser && !isGuestSession) {
                localStorage.setItem(`nutriai_loggedFoods_${currentUser}`, JSON.stringify(updatedFoods));
            }
        },
        clearLogForDate: (date: Date) => {
            const { currentUser, isGuestSession, loggedFoods } = get();
            const dateStringToClear = date.toISOString().split('T')[0];
            const updatedFoods = loggedFoods.filter(food => food.date !== dateStringToClear);
            set({ loggedFoods: updatedFoods });
            if (currentUser && !isGuestSession) {
                localStorage.setItem(`nutriai_loggedFoods_${currentUser}`, JSON.stringify(updatedFoods));
            }
        },
        saveMeasurement: (data: Omit<BodyMeasurement, 'date'>) => {
            const { currentUser, isGuestSession, measurements } = get();
            const today = new Date().toISOString().split('T')[0];
            
            const existingEntryIndex = measurements.findIndex(m => m.date === today);
            let updatedMeasurements;

            if (existingEntryIndex > -1) {
                updatedMeasurements = measurements.map((m, index) => 
                    index === existingEntryIndex ? { ...data, date: today } : m
                );
            } else {
                updatedMeasurements = [...measurements, { ...data, date: today }];
            }
            
            updatedMeasurements.sort((a, b) => a.date.localeCompare(b.date));

            set({ measurements: updatedMeasurements });

            if (currentUser && !isGuestSession) {
                localStorage.setItem(`nutriai_measurements_${currentUser}`, JSON.stringify(updatedMeasurements));
            }

            // Post-action achievement check
             get().actions.addLoggedFood({} as LoggedFood); // Trigger achievement check from a common action
        },
        saveMealPlan: (plan: MealPlan, name: string) => {
            const { currentUser, isGuestSession, savedMealPlans, addToast } = get();
            if (isGuestSession) {
                addToast("Sign up to save meal plans!", 'info');
                return;
            }
            const newPlan: SavedMealPlan = { ...plan, id: Date.now(), name };
            const updatedPlans = [...savedMealPlans, newPlan];
            set({ savedMealPlans: updatedPlans });
            if (currentUser) {
                localStorage.setItem(`nutriai_savedPlans_${currentUser}`, JSON.stringify(updatedPlans));
            }
            addToast(`Meal plan "${name}" saved!`, 'success');
        },
        deleteSavedMealPlan: (id: number) => {
             const { currentUser, isGuestSession, savedMealPlans, addToast } = get();
             const updatedPlans = savedMealPlans.filter(p => p.id !== id);
             set({ savedMealPlans: updatedPlans });
             if (currentUser && !isGuestSession) {
                localStorage.setItem(`nutriai_savedPlans_${currentUser}`, JSON.stringify(updatedPlans));
             }
             addToast('Meal plan deleted.', 'success');
        }
    },
}));

export { useAppStore };
