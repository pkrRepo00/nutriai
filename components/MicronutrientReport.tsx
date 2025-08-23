import React, { useState } from 'react';
import { Totals, RdaSet, Rda, LoggedFood } from '../types';
import { TargetIcon, ExclamationTriangleIcon, SpinnerIcon } from './icons';
import { getWeeklyInsight } from '../services/insightService';

interface MicronutrientReportProps {
  totals: Totals;
  rdas: RdaSet | null;
  loggedFoods: LoggedFood[];
}

const NutrientRow: React.FC<{
  name: string;
  consumed: number;
  consumedUnit: string;
  goal?: Rda;
}> = ({ name, consumed, consumedUnit, goal }) => {
  const goalAmount = goal?.amount || 0;
  const progress = goalAmount > 0 ? (consumed / goalAmount) * 100 : 0;
  const displayProgress = Math.min(progress, 100);
  const isDeficient = progress > 0 && progress < 50;

  let barColorClass = 'bg-gray-300 dark:bg-gray-600';
  if (progress >= 100) {
    barColorClass = 'bg-green-500';
  } else if (progress >= 50) {
    barColorClass = 'bg-yellow-500';
  } else {
    barColorClass = 'bg-red-500';
  }

  return (
    <div className="py-3 px-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
      <div className="flex justify-between items-center mb-1">
        <span className="font-semibold text-gray-800 dark:text-gray-200 flex items-center gap-2">
            {name}
            {isDeficient && <ExclamationTriangleIcon className="h-4 w-4 text-red-500" title="Intake is less than 50% of goal" />}
        </span>
        <span className="text-sm text-gray-600 dark:text-gray-400">
          {consumed.toFixed(1)} {consumedUnit} / {goal ? `${goal.amount} ${goal.unit}` : '?'}
        </span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
        <div 
          className={`h-2.5 rounded-full transition-all duration-500 ${barColorClass}`} 
          style={{ width: `${displayProgress}%` }}
        ></div>
      </div>
    </div>
  );
};

const MicronutrientReport: React.FC<MicronutrientReportProps> = ({ totals, rdas, loggedFoods }) => {
  const [weeklyInsight, setWeeklyInsight] = useState<string | null>(null);
  const [isInsightLoading, setIsInsightLoading] = useState(false);
  const [insightError, setInsightError] = useState<string | null>(null);
  
  const handleGetInsight = async () => {
    if (!rdas) return;
    setIsInsightLoading(true);
    setInsightError(null);
    setWeeklyInsight(null);
    try {
      const insight = await getWeeklyInsight(loggedFoods, rdas);
      setWeeklyInsight(insight);
    } catch (error) {
      setInsightError(error instanceof Error ? error.message : "Failed to get insight.");
    } finally {
      setIsInsightLoading(false);
    }
  };

  if (!rdas) {
    return (
      <div className="bg-white dark:bg-gray-800/50 p-6 rounded-3xl shadow-lg text-center">
        <TargetIcon className="h-16 w-16 mx-auto text-gray-300 dark:text-gray-600 mb-4"/>
        <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">Profile Needed</h3>
        <p className="text-gray-500 dark:text-gray-400 mt-1 max-w-xs mx-auto">
            Please complete your profile in settings to get a personalized vitamin and mineral report.
        </p>
      </div>
    );
  }

  const vitaminKeys = Object.keys(rdas.vitamins).sort();
  const mineralKeys = Object.keys(rdas.minerals).sort();

  return (
    <div className="bg-white dark:bg-gray-800/50 p-6 rounded-3xl shadow-lg max-w-4xl mx-auto space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-center mb-2 text-gray-800 dark:text-gray-200">Weekly Health Insights</h2>
        <p className="text-center text-gray-500 dark:text-gray-400 mb-4">Get AI-powered feedback on your nutrition over the last 7 days.</p>
        <div className="text-center">
          <button 
            onClick={handleGetInsight}
            disabled={isInsightLoading}
            className="px-6 py-2 bg-primary text-white font-semibold rounded-full shadow-md hover:bg-primary-600 disabled:bg-gray-400 transition-colors"
          >
            {isInsightLoading ? <span className="flex items-center gap-2"><SpinnerIcon className="animate-spin h-5 w-5" /> Analyzing...</span> : "Analyze My Week"}
          </button>
        </div>
        
        {weeklyInsight && (
            <div className="mt-4 p-4 bg-primary/10 dark:bg-primary/20 border-l-4 border-primary rounded-r-lg">
                <p className="text-gray-800 dark:text-gray-200 whitespace-pre-wrap">{weeklyInsight}</p>
            </div>
        )}
        {insightError && (
             <div className="mt-4 p-4 bg-red-100 dark:bg-red-900/50 border-l-4 border-red-500 rounded-r-lg">
                <p className="text-red-800 dark:text-red-200">{insightError}</p>
            </div>
        )}
      </div>

      <div>
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800 dark:text-gray-200">Today's Vitamins & Minerals Report</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          <div>
            <h3 className="text-xl font-semibold mb-4 text-gray-700 dark:text-gray-300">Vitamins</h3>
            <div className="space-y-3">
              {vitaminKeys.map(key => (
                <NutrientRow 
                  key={key}
                  name={key}
                  consumed={totals.vitamins[key]?.amount || 0}
                  consumedUnit={totals.vitamins[key]?.unit || rdas.vitamins[key].unit}
                  goal={rdas.vitamins[key]}
                />
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4 text-gray-700 dark:text-gray-300">Minerals</h3>
            <div className="space-y-3">
              {mineralKeys.map(key => (
                <NutrientRow 
                  key={key}
                  name={key}
                  consumed={totals.minerals[key]?.amount || 0}
                  consumedUnit={totals.minerals[key]?.unit || rdas.minerals[key].unit}
                  goal={rdas.minerals[key]}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MicronutrientReport;