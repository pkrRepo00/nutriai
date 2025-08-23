import React from 'react';
import { ALL_ACHIEVEMENTS } from '../services/achievementService';
import { TrophyIcon } from './icons';

interface AchievementsProps {
  unlockedAchievementIds: string[];
}

const Achievements: React.FC<AchievementsProps> = ({ unlockedAchievementIds }) => {
  return (
    <div className="bg-white dark:bg-gray-800/50 p-6 rounded-3xl shadow-lg max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-center mb-6 text-gray-800 dark:text-gray-200">Your Achievements</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {ALL_ACHIEVEMENTS.map(ach => {
          const isUnlocked = unlockedAchievementIds.includes(ach.id);
          return (
            <div 
              key={ach.id}
              className={`p-6 rounded-xl border-2 transition-all duration-300 ${isUnlocked ? 'border-yellow-400 bg-yellow-50 dark:bg-yellow-900/40' : 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800'}`}
            >
              <div className="flex items-center gap-4">
                <div className={`flex-shrink-0 p-3 rounded-full ${isUnlocked ? 'bg-yellow-400' : 'bg-gray-200 dark:bg-gray-700'}`}>
                    <TrophyIcon className={`h-8 w-8 ${isUnlocked ? 'text-white' : 'text-gray-400 dark:text-gray-500'}`} />
                </div>
                <div>
                    <h3 className={`font-bold text-lg ${isUnlocked ? 'text-yellow-900 dark:text-yellow-200' : 'text-gray-800 dark:text-gray-300'}`}>
                        {ach.name}
                    </h3>
                    <p className={`text-sm ${isUnlocked ? 'text-yellow-700 dark:text-yellow-400' : 'text-gray-500 dark:text-gray-400'}`}>
                        {ach.description}
                    </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Achievements;
