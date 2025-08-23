import React, { useState, useEffect, useMemo } from 'react';
import { UserProfile, activityLevels, Gender, LifeStage, HealthGoal } from '../types';
import { useAppStore } from '../store/useAppStore';
import { CloseIcon, ArrowTrendingDownIcon, ArrowTrendingUpIcon, ScaleIcon } from './icons';

interface SettingsProps {
  isVisible: boolean;
  onClose: () => void;
}

const Settings: React.FC<SettingsProps> = ({ isVisible, onClose }) => {
  const initialProfile = useAppStore(state => state.userProfile);
  const saveUserProfile = useAppStore(state => state.actions.saveUserProfile);

  const [formState, setFormState] = useState({
    gender: 'male' as Gender,
    age: '30',
    weight: '70',
    height: '175',
    activityLevel: '1.55',
    lifeStage: 'standard' as LifeStage,
    goal: 'maintenance' as HealthGoal,
  });

  useEffect(() => {
      setFormState({
        gender: initialProfile?.gender || 'male',
        age: initialProfile?.age ? String(initialProfile.age) : '30',
        weight: initialProfile?.weight ? String(initialProfile.weight) : '70',
        height: initialProfile?.height ? String(initialProfile.height) : '175',
        activityLevel: String(initialProfile?.activityLevel || 1.55),
        lifeStage: initialProfile?.lifeStage || 'standard',
        goal: initialProfile?.goal || 'maintenance',
      });
  }, [initialProfile, isVisible]);


  const [isFormValid, setIsFormValid] = useState(false);

  useEffect(() => {
    const age = Number(formState.age);
    const weight = Number(formState.weight);
    const height = Number(formState.height);
    setIsFormValid(age > 0 && weight > 0 && height > 0);
  }, [formState]);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  const handleGoalChange = (goal: HealthGoal) => {
    setFormState(prev => ({ ...prev, goal }));
  }

  const handleSave = () => {
    if (!isFormValid) return;
    const profileToSave: UserProfile = {
        gender: formState.gender,
        age: Number(formState.age),
        weight: Number(formState.weight),
        height: Number(formState.height),
        activityLevel: Number(formState.activityLevel) as UserProfile['activityLevel'],
        lifeStage: formState.gender === 'female' ? formState.lifeStage : undefined,
        goal: formState.goal,
    };
    saveUserProfile(profileToSave);
    onClose();
  };

  const { bmr, tdee } = useMemo(() => {
    const age = Number(formState.age);
    const weight = Number(formState.weight);
    const height = Number(formState.height);

    if (!isFormValid || age <= 0 || weight <= 0 || height <= 0) return { bmr: 0, tdee: 0 };
    
    const gender = formState.gender;
    const activityLevel = Number(formState.activityLevel);
    
    let calculatedBmr;
    if (gender === 'male') {
        calculatedBmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
        calculatedBmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }

    let calculatedTdee = calculatedBmr * activityLevel;
    
    if (formState.goal === 'weight-loss') {
        calculatedTdee -= 300;
    } else if (formState.goal === 'muscle-gain') {
        calculatedTdee += 300;
    }

    return { bmr: Math.round(calculatedBmr), tdee: Math.round(calculatedTdee) };
  }, [formState, isFormValid]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center animate-fade-in">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-lg m-4 p-6 relative max-h-[90vh] overflow-y-auto">
        <button onClick={onClose} className="absolute top-4 right-4 p-2 text-gray-500 hover:text-gray-800 dark:hover:text-gray-200">
          <CloseIcon className="h-6 w-6" />
        </button>
        <h2 className="text-2xl font-bold text-center mb-1 text-gray-800 dark:text-gray-200">Your Profile & Goals</h2>
        <p className="text-center text-gray-500 dark:text-gray-400 mb-6">Calculate your daily nutritional needs.</p>
        
        <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Gender</label>
              <div className="grid grid-cols-2 gap-2 rounded-lg bg-gray-100 dark:bg-gray-700 p-1">
                  <button onClick={() => setFormState(p => ({...p, gender: 'male'}))} className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${formState.gender === 'male' ? 'bg-primary text-white shadow' : 'text-gray-600 dark:text-gray-300'}`}>Male</button>
                  <button onClick={() => setFormState(p => ({...p, gender: 'female'}))} className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${formState.gender === 'female' ? 'bg-primary text-white shadow' : 'text-gray-600 dark:text-gray-300'}`}>Female</button>
              </div>
            </div>

            {formState.gender === 'female' && (
              <div>
                <label htmlFor="lifeStage" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Life Stage</label>
                <select name="lifeStage" id="lifeStage" value={formState.lifeStage} onChange={handleChange} className="mt-1 w-full p-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm">
                    <option value="standard">Standard</option>
                    <option value="pregnant">Pregnant</option>
                    <option value="lactating">Lactating</option>
                </select>
              </div>
            )}
          
            <div className="grid grid-cols-3 gap-4">
              <div>
                  <label htmlFor="age" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Age</label>
                  <input type="number" name="age" id="age" value={formState.age} onChange={handleChange} min="1" className="mt-1 w-full p-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm" />
              </div>
              <div>
                  <label htmlFor="weight" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Weight (kg)</label>
                  <input type="number" name="weight" id="weight" value={formState.weight} onChange={handleChange} min="1" className="mt-1 w-full p-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm" />
              </div>
              <div>
                  <label htmlFor="height" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Height (cm)</label>
                  <input type="number" name="height" id="height" value={formState.height} onChange={handleChange} min="1" className="mt-1 w-full p-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm" />
              </div>
            </div>

            <div>
              <label htmlFor="activityLevel" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Activity Level</label>
              <select name="activityLevel" id="activityLevel" value={formState.activityLevel} onChange={handleChange} className="mt-1 w-full p-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm">
                  {activityLevels.map(level => (
                      <option key={level.value} value={level.value}>{level.label}</option>
                  ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Health Goal</label>
              <div className="grid grid-cols-3 gap-2">
                <GoalButton icon={<ScaleIcon />} label="Maintenance" goal="maintenance" currentGoal={formState.goal} onClick={handleGoalChange} />
                <GoalButton icon={<ArrowTrendingDownIcon />} label="Weight Loss" goal="weight-loss" currentGoal={formState.goal} onClick={handleGoalChange} />
                <GoalButton icon={<ArrowTrendingUpIcon />} label="Muscle Gain" goal="muscle-gain" currentGoal={formState.goal} onClick={handleGoalChange} />
              </div>
            </div>
            
            <div className="pt-4 text-center bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4">
                <p className="text-sm text-gray-600 dark:text-gray-400">Your BMR (Basal Metabolic Rate) is <strong className="text-primary">{bmr}</strong> kcal.</p>
                <p className="font-bold text-lg text-gray-800 dark:text-gray-200">Estimated Daily Calorie Goal: <strong className="text-primary text-xl">{tdee}</strong> kcal</p>
            </div>
        </div>

        <button onClick={handleSave} disabled={!isFormValid} className="w-full mt-6 py-3 px-4 bg-primary hover:bg-primary-600 text-white font-bold rounded-lg shadow-md disabled:bg-gray-400 transition-all">
          Save & Close
        </button>
      </div>
    </div>
  );
};

const GoalButton: React.FC<{
  icon: React.ReactNode;
  label: string;
  goal: HealthGoal;
  currentGoal: HealthGoal;
  onClick: (goal: HealthGoal) => void;
}> = ({ icon, label, goal, currentGoal, onClick }) => (
    <button 
        onClick={() => onClick(goal)}
        className={`flex flex-col items-center justify-center p-3 text-sm font-semibold rounded-lg border-2 transition-all ${currentGoal === goal ? 'bg-primary/10 border-primary text-primary' : 'bg-gray-100 dark:bg-gray-700 border-transparent hover:border-gray-300 dark:hover:border-gray-600 text-gray-600 dark:text-gray-300'}`}
    >
        {React.cloneElement(icon as React.ReactElement<{ className?: string }>, { className: 'h-6 w-6 mb-1' })}
        <span>{label}</span>
    </button>
);

export default Settings;