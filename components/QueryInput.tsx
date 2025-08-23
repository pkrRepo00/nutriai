import React, { useState, useRef } from 'react';
import { SearchIcon, SpinnerIcon, CameraIcon } from './icons';
import { getFoodDescriptionFromImage } from '../services/geminiService';
import { Toast } from '../types';

interface QueryInputProps {
  onSubmit: (query: string) => void;
  isLoading: boolean;
  addToast: (message: string, type: Toast['type']) => void;
}

const fileToGenerativePart = (file: File): Promise<{mimeType: string, base64: string}> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result !== 'string') {
        return reject(new Error("Failed to read file as base64 string"));
      }
      const base64 = reader.result.split(',')[1];
      if (!base64) {
        return reject(new Error("Failed to extract base64 data from file"));
      }
      resolve({
        mimeType: file.type,
        base64: base64,
      });
    };
    reader.onerror = (err) => {
        reject(err);
    }
    reader.readAsDataURL(file);
  });
};


const QueryInput: React.FC<QueryInputProps> = ({ onSubmit, isLoading, addToast }) => {
  const [query, setQuery] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(query);
  };
  
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsAnalyzing(true);
    setQuery(''); // Clear previous query
    try {
        const {mimeType, base64} = await fileToGenerativePart(file);
        const description = await getFoodDescriptionFromImage(base64, mimeType);
        setQuery(description);
    } catch (error) {
        console.error(error);
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred during image analysis.";
        addToast(errorMessage, 'error');
    } finally {
        setIsAnalyzing(false);
        // Reset file input value to allow re-uploading the same file
        if(fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    }
  }

  const handleCameraClick = () => {
    fileInputRef.current?.click();
  }

  const isBusy = isLoading || isAnalyzing;

  return (
    <div>
      <form onSubmit={handleSubmit} className="relative">
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept="image/*"
          capture="environment"
          disabled={isBusy}
        />
        <button
          type="button"
          onClick={handleCameraClick}
          disabled={isBusy}
          className="absolute left-2 top-1/2 -translate-y-1/2 flex items-center justify-center h-10 w-10 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full disabled:cursor-not-allowed transition-colors"
          aria-label="Log food with photo"
        >
          {isAnalyzing ? <SpinnerIcon className="h-5 w-5 animate-spin" /> : <CameraIcon className="h-6 w-6" />}
        </button>

        <input
          type="text"
          id="food-query-input"
          value={isAnalyzing ? 'Analyzing your meal...' : query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g., 200g of grilled salmon and a cup of quinoa"
          className="w-full pl-14 pr-28 py-4 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-full focus:ring-4 focus:ring-primary/30 focus:border-primary dark:focus:border-primary outline-none transition-all duration-300 shadow-sm"
          disabled={isBusy}
        />
        <button
          type="submit"
          disabled={isBusy || !query}
          className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center justify-center gap-2 px-6 py-3 bg-primary hover:bg-primary-600 text-white font-semibold rounded-full disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-primary/40 focus:outline-none focus:ring-4 focus:ring-primary/50"
        >
          {isLoading ? (
            <>
              <SpinnerIcon className="h-5 w-5 animate-spin" />
              <span>Analyzing...</span>
            </>
          ) : (
            <>
              <SearchIcon className="h-5 w-5" />
              <span>Ask AI</span>
            </>
          )}
        </button>
      </form>
      {isAnalyzing && (
        <div role="status" aria-label="Analyzing image" className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1 mt-3 overflow-hidden">
          <div className="bg-primary h-1 rounded-full animate-indeterminate-progress"></div>
        </div>
      )}
    </div>
  );
};

export default QueryInput;