import { Achievement, LoggedFood, UserProfile, BodyMeasurement } from '../types';

export const ALL_ACHIEVEMENTS: Achievement[] = [
    { id: 'first_log', name: 'First Step', description: 'Log your very first meal.' },
    { id: 'profiler', name: 'Identity Unlocked', description: 'Complete your user profile.' },
    { id: 'tracker_1', name: 'First Measurement', description: 'Log your body measurements for the first time.' },
    { id: 'streak_3', name: 'Getting Started', description: 'Log food for 3 days in a row.' },
    { id: 'streak_7', name: 'Consistent Eater', description: 'Log food for a full week (7 days).' },
    { id: 'tracker_3', name: 'Getting Consistent', description: 'Log measurements on 3 different days.' },
];

interface AchievementCheckPayload {
    loggedFoods: LoggedFood[];
    measurements: BodyMeasurement[];
    userProfile: UserProfile | null;
    unlockedAchievementIds: string[];
}

export const checkAndUnlockAchievements = (payload: AchievementCheckPayload): Achievement[] => {
    const { loggedFoods, measurements, userProfile, unlockedAchievementIds } = payload;
    const newlyUnlocked: Achievement[] = [];

    const hasAchievement = (id: string) => unlockedAchievementIds.includes(id);

    // 1. First Log
    if (!hasAchievement('first_log') && loggedFoods.length > 0) {
        const achievement = ALL_ACHIEVEMENTS.find(a => a.id === 'first_log');
        if (achievement) newlyUnlocked.push(achievement);
    }
    
    // 2. Profiler
    if (!hasAchievement('profiler') && userProfile) {
        const achievement = ALL_ACHIEVEMENTS.find(a => a.id === 'profiler');
        if (achievement) newlyUnlocked.push(achievement);
    }

    // 3. First Measurement
    if (!hasAchievement('tracker_1') && measurements.length > 0) {
        const achievement = ALL_ACHIEVEMENTS.find(a => a.id === 'tracker_1');
        if (achievement) newlyUnlocked.push(achievement);
    }

    // 4. Consistent Measurements (3 days)
    if (!hasAchievement('tracker_3') && measurements.length >= 3) {
        const achievement = ALL_ACHIEVEMENTS.find(a => a.id === 'tracker_3');
        if (achievement) newlyUnlocked.push(achievement);
    }
    
    // 5. Logging streaks
    if (loggedFoods.length > 0) {
        const loggedDates = [...new Set(loggedFoods.map(f => f.date))].sort();
        let maxStreak = 0;
        if (loggedDates.length > 0) {
            let currentStreak = 1;
            for (let i = 1; i < loggedDates.length; i++) {
                const prevDate = new Date(loggedDates[i-1]);
                const currDate = new Date(loggedDates[i]);
                const diffTime = currDate.getTime() - prevDate.getTime();
                const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
                if (diffDays === 1) {
                    currentStreak++;
                } else if (diffDays > 1) {
                    maxStreak = Math.max(maxStreak, currentStreak);
                    currentStreak = 1; // Reset streak
                }
            }
            maxStreak = Math.max(maxStreak, currentStreak);
        }
        
        if (!hasAchievement('streak_3') && maxStreak >= 3) {
             const achievement = ALL_ACHIEVEMENTS.find(a => a.id === 'streak_3');
             if (achievement) newlyUnlocked.push(achievement);
        }
        if (!hasAchievement('streak_7') && maxStreak >= 7) {
            const achievement = ALL_ACHIEVEMENTS.find(a => a.id === 'streak_7');
            if (achievement) newlyUnlocked.push(achievement);
        }
    }

    return newlyUnlocked;
};
