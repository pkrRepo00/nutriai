
import React, { useState, useEffect } from 'react';
import { CloseIcon } from './icons';

interface SavePlanModalProps {
  isVisible: boolean;
  onClose: () => void;
  onSave: (name: string) => void;
}

const SavePlanModal: React.FC<SavePlanModalProps> = ({ isVisible, onClose, onSave }) => {
  const [name, setName] = useState('');

  useEffect(() => {
    if (isVisible) {
      // Generate a default name when the modal opens
      const date = new Date().toLocaleDateString(undefined, { month: 'long', day: 'numeric' });
      setName(`Meal Plan for ${date}`);
    } else {
      setName(''); // Reset on close
    }
  }, [isVisible]);

  const handleSave = () => {
    if (name.trim()) {
      onSave(name.trim());
    }
  };
  
  const isFormValid = name.trim().length > 0;

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center animate-fade-in" role="dialog" aria-modal="true">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-sm m-4 p-6 relative">
        <button onClick={onClose} className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 dark:hover:text-white rounded-full">
          <CloseIcon className="h-6 w-6" />
        </button>
        <h2 className="text-2xl font-bold text-center mb-1 text-gray-800 dark:text-gray-200">Save Meal Plan</h2>
        <p className="text-center text-gray-500 dark:text-gray-400 mb-6">Give this meal plan a name to save it.</p>
        
        <div className="space-y-4">
            <div>
                <label htmlFor="plan-name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Plan Name</label>
                <input 
                    type="text" 
                    name="plan-name" 
                    id="plan-name" 
                    value={name} 
                    onChange={(e) => setName(e.target.value)}
                    required 
                    className="mt-1 w-full p-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm" 
                />
            </div>
        </div>

        <div className="mt-6 flex gap-3">
             <button onClick={onClose} className="w-full py-2.5 px-4 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-bold rounded-lg transition-all">
                Cancel
            </button>
            <button onClick={handleSave} disabled={!isFormValid} className="w-full py-2.5 px-4 bg-primary hover:bg-primary-600 text-white font-bold rounded-lg shadow-md disabled:bg-gray-400 dark:disabled:bg-gray-600 transition-all">
                Save
            </button>
        </div>
      </div>
    </div>
  );
};

export default SavePlanModal;
