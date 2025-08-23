import React from 'react';

const SkeletonBox: React.FC<{ className?: string }> = ({ className }) => (
    <div className={`bg-gray-200 dark:bg-gray-700 rounded-md ${className || ''}`}></div>
);

const NutritionCardSkeleton: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 flex items-center justify-center p-4 animate-fade-in" role="status" aria-label="Loading nutrition information">
      <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 w-full max-w-md animate-pulse">
        <div className="text-center mb-6 space-y-2">
            <SkeletonBox className="h-7 w-3/4 mx-auto" />
            <SkeletonBox className="h-4 w-1/3 mx-auto" />
        </div>
        
        <div className="text-center mb-6 space-y-2">
            <SkeletonBox className="h-5 w-1/3 mx-auto mb-3" />
            <SkeletonBox className="h-14 w-1/2 mx-auto" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="flex flex-col items-center p-3 rounded-lg bg-gray-100 dark:bg-gray-900/50 space-y-2">
                <SkeletonBox className="h-4 w-12" />
                <SkeletonBox className="h-6 w-8" />
                <SkeletonBox className="h-3 w-4" />
            </div>
             <div className="flex flex-col items-center p-3 rounded-lg bg-gray-100 dark:bg-gray-900/50 space-y-2">
                <SkeletonBox className="h-4 w-12" />
                <SkeletonBox className="h-6 w-8" />
                <SkeletonBox className="h-3 w-4" />
            </div>
             <div className="flex flex-col items-center p-3 rounded-lg bg-gray-100 dark:bg-gray-900/50 space-y-2">
                <SkeletonBox className="h-4 w-12" />
                <SkeletonBox className="h-6 w-8" />
                <SkeletonBox className="h-3 w-4" />
            </div>
             <div className="flex flex-col items-center p-3 rounded-lg bg-gray-100 dark:bg-gray-900/50 space-y-2">
                <SkeletonBox className="h-4 w-12" />
                <SkeletonBox className="h-6 w-8" />
                <SkeletonBox className="h-3 w-4" />
            </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 mt-6">
            <SkeletonBox className="h-12 w-full flex-grow rounded-lg" />
            <SkeletonBox className="h-12 w-full sm:w-48 rounded-lg" />
        </div>
      </div>
    </div>
  );
};

export default NutritionCardSkeleton;
