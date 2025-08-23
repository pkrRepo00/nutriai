import React, { useState, useEffect } from 'react';
import { BodyMeasurement } from '../types';
import { CloseIcon } from './icons';

interface LogMeasurementModalProps {
  isVisible: boolean;
  onClose: () => void;
  onSave: (data: Omit<BodyMeasurement, 'date'>) => void;
  existingMeasurement?: BodyMeasurement;
}

const LogMeasurementModal: React.FC<LogMeasurementModalProps> = ({ isVisible, onClose, onSave, existingMeasurement }) => {
  const [weight, setWeight] = useState('');
  const [belly, setBelly] = useState('');
  const [biceps, setBiceps] = useState('');

  useEffect(() => {
    if (isVisible) {
      setWeight(existingMeasurement?.weight?.toString() || '');
      setBelly(existingMeasurement?.belly?.toString() || '');
      setBiceps(existingMeasurement?.biceps?.toString() || '');
    }
  }, [isVisible, existingMeasurement]);

  const handleSave = () => {
    const weightNum = parseFloat(weight);
    if (isNaN(weightNum) || weightNum <= 0) {
        alert("Please enter a valid weight.");
        return;
    }

    const measurementData = {
        weight: weightNum,
        belly: belly ? parseFloat(belly) : undefined,
        biceps: biceps ? parseFloat(biceps) : undefined,
    };
    onSave(measurementData);
  };
  
  const isFormValid = !!weight && parseFloat(weight) > 0;

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center animate-fade-in" role="dialog" aria-modal="true">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-sm m-4 p-6 relative">
        <button onClick={onClose} className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 dark:hover:text-white rounded-full">
          <CloseIcon className="h-6 w-6" />
        </button>
        <h2 className="text-2xl font-bold text-center mb-1 text-gray-800 dark:text-gray-200">Log Measurements</h2>
        <p className="text-center text-gray-500 dark:text-gray-400 mb-6">Enter your measurements for today.</p>
        
        <div className="space-y-4">
            <div>
                <label htmlFor="weight" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Weight (kg) <span className="text-red-500">*</span></label>
                <input type="number" name="weight" id="weight" value={weight} onChange={(e) => setWeight(e.target.value)} min="0" step="0.1" required className="mt-1 w-full p-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm" />
            </div>
            <div>
                <label htmlFor="belly" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Belly (cm)</label>
                <input type="number" name="belly" id="belly" value={belly} onChange={(e) => setBelly(e.target.value)} min="0" step="0.1" className="mt-1 w-full p-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm" />
            </div>
            <div>
                <label htmlFor="biceps" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Biceps (cm)</label>
                <input type="number" name="biceps" id="biceps" value={biceps} onChange={(e) => setBiceps(e.target.value)} min="0" step="0.1" className="mt-1 w-full p-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm" />
            </div>
        </div>

        <button onClick={handleSave} disabled={!isFormValid} className="w-full mt-6 py-3 px-4 bg-primary hover:bg-primary-600 text-white font-bold rounded-lg shadow-md disabled:bg-gray-400 dark:disabled:bg-gray-600 transition-all">
          {existingMeasurement ? 'Update' : 'Save'}
        </button>
      </div>
    </div>
  );
};

export default LogMeasurementModal;
