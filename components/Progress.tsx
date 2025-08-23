import React from 'react';
import { BodyMeasurement } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { PlusCircleIcon, TargetIcon } from './icons';

interface ProgressProps {
    measurements: BodyMeasurement[];
    onLogMeasurement: () => void;
}

interface ChartCardProps {
    title: string;
    data: BodyMeasurement[];
    dataKey: keyof BodyMeasurement;
    color: string;
    unit: string;
}

const ChartCard: React.FC<ChartCardProps> = ({ title, data, dataKey, color, unit }) => {
    const filteredData = data.filter(item => item[dataKey] != null && item[dataKey] as number > 0);

    if (filteredData.length < 2) {
        return (
            <div className="bg-white dark:bg-gray-800/50 p-6 rounded-3xl shadow-lg">
                <h3 className="text-xl font-bold text-center mb-4 text-gray-800 dark:text-gray-200">{title}</h3>
                <div className="flex flex-col items-center justify-center h-48 text-center text-gray-500 dark:text-gray-400">
                    <p>Not enough data to display a chart.</p>
                    <p className="text-sm">Log at least two measurements for a trend to appear.</p>
                </div>
            </div>
        );
    }
    
    // Format date for display on X-axis
    const formatXAxis = (tickItem: string) => {
        const date = new Date(tickItem);
        return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    };

    return (
        <div className="bg-white dark:bg-gray-800/50 p-6 rounded-3xl shadow-lg">
            <h3 className="text-xl font-bold text-center mb-4 text-gray-800 dark:text-gray-200">{title}</h3>
            <div style={{ width: '100%', height: 300 }}>
                <ResponsiveContainer>
                    <LineChart
                        data={filteredData}
                        margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(128, 128, 128, 0.2)" />
                        <XAxis dataKey="date" tickFormatter={formatXAxis} />
                        <YAxis domain={['dataMin - 1', 'dataMax + 1']} unit={unit} />
                        <Tooltip 
                            contentStyle={{ 
                                backgroundColor: 'rgba(31, 41, 55, 0.8)',
                                border: 'none', 
                                borderRadius: '0.5rem', 
                                color: '#fff' 
                            }} 
                            labelStyle={{ fontWeight: 'bold' }}
                            formatter={(value) => [`${value} ${unit}`, null]}
                        />
                        <Legend />
                        <Line type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2} activeDot={{ r: 8 }} dot={{ r: 4 }} name={title.split(' ')[0]} />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};


const Progress: React.FC<ProgressProps> = ({ measurements, onLogMeasurement }) => {
    return (
        <div className="max-w-7xl mx-auto space-y-8">
            <div className="text-center">
                <button
                    onClick={onLogMeasurement}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary hover:bg-primary-600 text-white font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-primary/40 focus:outline-none focus:ring-4 focus:ring-primary/50"
                >
                    <PlusCircleIcon className="h-6 w-6"/>
                    <span>Log Today's Measurements</span>
                </button>
            </div>
            
            {measurements.length === 0 ? (
                <div className="text-center py-20 bg-white dark:bg-gray-800/50 rounded-3xl shadow-lg">
                    <TargetIcon className="h-16 w-16 mx-auto text-gray-300 dark:text-gray-600 mb-4"/>
                    <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">No Measurements Logged</h3>
                    <p className="text-gray-500 dark:text-gray-400 mt-1 max-w-xs mx-auto">Click the button above to log your first measurement and start tracking your progress!</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-8">
                    <ChartCard title="Weight Progress" data={measurements} dataKey="weight" color="#10b981" unit="kg" />
                    <ChartCard title="Belly Progress" data={measurements} dataKey="belly" color="#3b82f6" unit="cm" />
                    <ChartCard title="Biceps Progress" data={measurements} dataKey="biceps" color="#ef4444" unit="cm" />
                </div>
            )}
        </div>
    );
};

export default Progress;
