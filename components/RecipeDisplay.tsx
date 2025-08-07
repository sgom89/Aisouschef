import React from 'react';
import { Recipe } from '../types';
import { ClockIcon, UsersIcon, ClipboardListIcon, PresentationChartLineIcon, ArrowLeftIcon } from './icons';

interface RecipeDisplayProps {
    recipe: Recipe;
    onReset: () => void;
}

const RecipeDisplay: React.FC<RecipeDisplayProps> = ({ recipe, onReset }) => {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-700 animate-fade-in">
            <div className="p-8">
                 <button onClick={onReset} className="flex items-center gap-2 text-sm font-semibold text-green-600 hover:text-green-700 dark:hover:text-green-500 mb-6 transition-colors">
                    <ArrowLeftIcon className="w-4 h-4" />
                    Create Another Recipe
                </button>
                <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight font-serif">{recipe.title}</h2>
                <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">{recipe.description}</p>

                <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4 text-center border-t border-b border-gray-200 dark:border-gray-700 py-4">
                    <div className="flex flex-col items-center">
                        <ClockIcon className="w-6 h-6 mb-1 text-green-600" />
                        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Prep Time</span>
                        <span className="font-bold text-gray-800 dark:text-gray-200">{recipe.prepTime}</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <ClockIcon className="w-6 h-6 mb-1 text-green-600" />
                        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Cook Time</span>
                        <span className="font-bold text-gray-800 dark:text-gray-200">{recipe.cookTime}</span>
                    </div>
                    <div className="flex flex-col items-center col-span-2 md:col-span-1 mt-4 md:mt-0">
                        <UsersIcon className="w-6 h-6 mb-1 text-green-600" />
                        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Servings</span>
                        <span className="font-bold text-gray-800 dark:text-gray-200">{recipe.servings}</span>
                    </div>
                </div>
            </div>

            <div className="px-8 pb-8 grid md:grid-cols-3 gap-8">
                <div className="md:col-span-1">
                    <h3 className="text-xl font-bold flex items-center gap-2 text-gray-900 dark:text-white mb-4">
                        <ClipboardListIcon className="w-6 h-6 text-green-600" />
                        Ingredients
                    </h3>
                    <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                        {recipe.ingredients.map((ingredient, index) => (
                            <li key={index} className="flex items-start">
                                <span className="mr-2 text-green-600">&#10003;</span>
                                <span>{ingredient}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="md:col-span-2">
                    <h3 className="text-xl font-bold flex items-center gap-2 text-gray-900 dark:text-white mb-4">
                        Instructions
                    </h3>
                    <ol className="space-y-4 text-gray-700 dark:text-gray-300">
                        {recipe.instructions.map((step, index) => (
                            <li key={index} className="flex items-start">
                                <span className="mr-3 flex-shrink-0 bg-green-600 text-white font-bold text-sm w-6 h-6 rounded-full flex items-center justify-center">{index + 1}</span>
                                <span>{step}</span>
                            </li>
                        ))}
                    </ol>

                    {recipe.platingSuggestion && (
                         <div className="mt-8 p-4 bg-green-50 dark:bg-gray-700/50 rounded-lg">
                            <h4 className="text-lg font-bold flex items-center gap-2 text-gray-900 dark:text-white mb-2">
                                <PresentationChartLineIcon className="w-6 h-6 text-green-600"/>
                                Plating Suggestion
                            </h4>
                            <p className="text-gray-700 dark:text-gray-300">{recipe.platingSuggestion}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default RecipeDisplay;
