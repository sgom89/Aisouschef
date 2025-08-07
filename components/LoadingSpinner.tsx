import React from 'react';
import { ChefHatIcon } from './icons';

const LoadingSpinner: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center p-12 text-center" role="status">
            <div className="relative">
                <ChefHatIcon className="w-16 h-16 text-gray-300 dark:text-gray-600" />
                <ChefHatIcon className="w-16 h-16 text-green-500 absolute top-0 left-0 animate-ping" />
            </div>
            <p className="mt-4 text-lg font-semibold text-gray-700 dark:text-gray-300">Your chef is thinking...</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">Crafting the perfect recipe for you.</p>
        </div>
    );
};

export default LoadingSpinner;
