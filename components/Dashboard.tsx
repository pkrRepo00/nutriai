
import React from 'react';
import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { Totals, MacroGoals } from '../types';
import { TargetIcon, ProteinIcon, CarbsIcon, FatIcon, FiberIcon } from './icons';

interface DashboardProps {
  totals: Totals;
  calorieGoal: number;
  macroGoals: MacroGoals;
  selectedDate: Date;
}

const MacroCircle: React.FC<{
    label: string;
    consumed: number;
    goal: number;
    color: string;
    unit?: string;
    icon: React.ReactNode;
}> = ({ label, consumed, goal, color, unit = 'g', icon }) => {
    const progress = goal > 0 ? (consumed / goal) * 100 : 0;
    const displayProgress = progress > 100 ? 100 : progress;

    const data = [{ name: label, value: displayProgress, fill: color }];

    return (
        <div className="flex flex-col items-center text-center p-2 bg-gray-50 dark:bg-gray-900/40 rounded-2xl">
            <div className="w-24 h-24 relative">
                <ResponsiveContainer width="100%" height="100%">
                    <RadialBarChart
                        innerRadius="70%"
                        outerRadius="90%"
                        data={data}
                        startAngle={90}
                        endAngle={-270}
                        barSize={8}
                    >
                        <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
                        <RadialBar background={{ fill: 'rgba(128, 128, 128, 0.1)' }} dataKey='value' cornerRadius={10} />
                         <Tooltip contentStyle={{
                            borderRadius: '8px',
                            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                            border: '1px solid rgba(128, 128, 128, 0.1)',
                            backgroundColor: 'rgba(30, 41, 59, 0.9)',
                            color: '#fff',
                        }}
                            formatter={(value) => [`${Math.round(consumed)} / ${goal}${unit}`, label]}
                        />
                    </RadialBarChart>
                </ResponsiveContainer>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                    {React.cloneElement(icon as React.ReactElement<any>, { className: "h-5 w-5", style: { color } })}
                    <span className="text-sm font-bold mt-0.5" style={{ color }}>{Math.round(progress)}%</span>
                </div>
            </div>
            <p className="font-semibold text-sm mt-1 text-gray-800 dark:text-gray-200">{label}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{Math.round(consumed)} / {goal}{unit}</p>
        </div>
    );
}


const Dashboard: React.FC<DashboardProps> = ({ totals, calorieGoal, macroGoals, selectedDate }) => {
  const { calories, protein, carbs, fat, fiber } = totals;
  
  const hasData = calorieGoal > 0;
  const overGoal = calories > calorieGoal;
  const progress = calorieGoal > 0 ? (calories / calorieGoal) * 100 : 0;
  const remainingCalories = calorieGoal - calories;
  
  const calorieRadialData = [
    { name: 'Calories', value: progress > 100 ? 100 : progress, fill: overGoal ? '#ef4444' : '#10b981' }
  ];

  const isToday = new Date().toDateString() === selectedDate.toDateString();
  const title = isToday ? "Today's Summary" : `Summary for ${selectedDate.toLocaleDateString()}`;

  return (
    <div className="bg-white dark:bg-gray-800/50 p-6 rounded-3xl shadow-lg h-full">
      <h2 className="text-2xl font-bold text-center mb-4 text-gray-800 dark:text-gray-200">{title}</h2>
      
      {hasData ? (
        <div className="flex flex-col items-center gap-6">
            {/* Main Calorie Circle */}
            <div className="w-56 h-56 relative">
                <ResponsiveContainer width="100%" height="100%">
                    <RadialBarChart 
                        innerRadius="80%" 
                        outerRadius="100%" 
                        data={calorieRadialData} 
                        startAngle={90} 
                        endAngle={-270}
                        barSize={12}
                    >
                        <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
                        <RadialBar background={{ fill: 'rgba(128, 128, 128, 0.1)' }} dataKey='value' cornerRadius={10} />
                    </RadialBarChart>
                </ResponsiveContainer>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                    <p className={`text-5xl font-extrabold ${overGoal ? 'text-red-500' : 'text-primary'}`}>
                        {Math.round(Math.abs(remainingCalories))}
                    </p>
                    <p className="text-gray-500 dark:text-gray-400 font-semibold text-sm">{overGoal ? 'Over' : 'Remaining'}</p>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Goal: {calorieGoal} kcal</p>
                </div>
            </div>

            {/* Macro Circles */}
            <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-4">
                <MacroCircle label="Protein" consumed={protein} goal={macroGoals.protein} color="#ef4444" icon={<ProteinIcon />} />
                <MacroCircle label="Carbs" consumed={carbs} goal={macroGoals.carbs} color="#3b82f6" icon={<CarbsIcon />} />
                <MacroCircle label="Fat" consumed={fat} goal={macroGoals.fat} color="#eab308" icon={<FatIcon />} />
                <MacroCircle label="Fiber" consumed={fiber} goal={macroGoals.fiber} color="#22c55e" icon={<FiberIcon />} />
            </div>
        </div>
      ) : (
        <div className="text-center py-10 flex flex-col items-center justify-center h-full">
            <TargetIcon className="h-16 w-16 mx-auto text-gray-300 dark:text-gray-600 mb-4"/>
            <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">No Goal Set</h3>
            <p className="text-gray-500 dark:text-gray-400 mt-1 max-w-xs">Open settings to create your profile and calculate your daily nutritional goals.</p>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
