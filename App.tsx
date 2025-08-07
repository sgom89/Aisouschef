
import React, { useState, useCallback } from 'react';
import { Recipe, MealPlan, Preference } from './types';
import { generateRecipe, generatePlan, PlanGenerationInputs } from './services/geminiService';

import Header from './components/Header';
import RecipeInputForm from './components/RecipeInputForm';
import PlanInputForm from './components/PlanInputForm';
import RecipeDisplay from './components/RecipeDisplay';
import PlanDisplay from './components/PlanDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import Footer from './components/Footer';

type View = 'form' | 'loading' | 'recipe' | 'plan' | 'error';
type ActiveTab = 'recipe' | 'plan';

const App: React.FC = () => {
    const [view, setView] = useState<View>('form');
    const [activeTab, setActiveTab] = useState<ActiveTab>('plan');
    const [recipe, setRecipe] = useState<Recipe | null>(null);
    const [plan, setPlan] = useState<MealPlan | null>(null);
    const [error, setError] = useState<string | null>(null);

    // Recipe Form state
    const [ingredients, setIngredients] = useState<string>('');
    const [recipePreferences, setRecipePreferences] = useState<Preference[]>([]);
    const [image, setImage] = useState<string | null>(null); // base64 string
    
    const isGenerating = view === 'loading';

    const handleGenerateRecipe = useCallback(async () => {
        if (!ingredients.trim() && !image) {
            setError("Please provide ingredients or take a photo.");
            setView('error');
            return;
        }
        setView('loading');
        setError(null);
        try {
            const newRecipe = await generateRecipe({
                ingredients,
                preferences: recipePreferences.map(p => p.name),
                image,
            });
            setRecipe(newRecipe);
            setView('recipe');
        } catch (err) {
            console.error(err);
            setError(err instanceof Error ? err.message : 'An unknown error occurred. Please try again.');
            setView('error');
        }
    }, [ingredients, recipePreferences, image]);
    
    const handleGeneratePlan = useCallback(async (inputs: PlanGenerationInputs) => {
        setView('loading');
        setError(null);
        try {
            const newPlan = await generatePlan(inputs);
            setPlan(newPlan);
            setView('plan');
        } catch(err) {
            console.error(err);
            setError(err instanceof Error ? err.message : 'An unknown error occurred. Please try again.');
            setView('error');
        }
    }, []);

    const handleReset = () => {
        setRecipe(null);
        setPlan(null);
        setError(null);
        setIngredients('');
        setRecipePreferences([]);
        setImage(null);
        setView('form');
    };

    const handleTabClick = (tab: ActiveTab) => {
        if (activeTab !== tab) {
            setActiveTab(tab);
            handleReset();
        }
    };
    
    const renderContent = () => {
        switch (view) {
            case 'loading':
                return <LoadingSpinner />;
            case 'error':
                return (
                    <div className="text-center p-8 bg-white rounded-2xl shadow-lg border border-red-200">
                        <h2 className="text-2xl font-bold text-red-600 mb-4">Oops! Something went wrong.</h2>
                        <p className="text-gray-600 mb-6">{error}</p>
                        <button
                            onClick={handleReset}
                            className="px-6 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors"
                        >
                            Try Again
                        </button>
                    </div>
                );
            case 'recipe':
                return recipe && <RecipeDisplay recipe={recipe} onReset={handleReset} />;
            case 'plan':
                return plan && <PlanDisplay plan={plan} onReset={handleReset} />;
            case 'form':
            default:
                return (
                    <>
                        <div className="text-center">
                            <h1 className="font-serif text-5xl md:text-6xl font-bold text-gray-800">Your Intelligent Sous-Chef</h1>
                            <p className="mt-4 text-lg text-gray-600">Transform ingredients into dishes or complete meal plans.</p>
                        </div>

                        <div className="mt-8 flex justify-center space-x-2">
                             <button
                                onClick={() => handleTabClick('recipe')}
                                className={`px-6 py-2 font-semibold rounded-md transition-all ${activeTab === 'recipe' ? 'bg-[#16A34A] text-white shadow-md' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                            >
                                Create Recipe
                            </button>
                             <button
                                onClick={() => handleTabClick('plan')}
                                className={`px-6 py-2 font-semibold rounded-md transition-all ${activeTab === 'plan' ? 'bg-[#16A34A] text-white shadow-md' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                            >
                                Create Plan
                            </button>
                            <button className="px-6 py-2 bg-gray-200 text-gray-500 font-semibold rounded-md cursor-not-allowed">
                                My Plan
                            </button>
                        </div>
                        
                        {activeTab === 'recipe' ? (
                            <RecipeInputForm
                                ingredients={ingredients}
                                onIngredientsChange={setIngredients}
                                preferences={recipePreferences}
                                onPreferencesChange={setRecipePreferences}
                                image={image}
                                onImageChange={setImage}
                                isGenerating={isGenerating}
                                onGenerate={handleGenerateRecipe}
                            />
                        ) : (
                           <PlanInputForm isGenerating={isGenerating} onGeneratePlan={handleGeneratePlan} />
                        )}
                    </>
                );
        }
    };

    return (
        <div className="min-h-screen flex flex-col font-sans text-gray-800 bg-[#F9F9F7]">
            <Header />
            <main className="flex-grow container mx-auto px-4 py-8 sm:px-6 lg:px-8 flex flex-col items-center">
                <div className="w-full max-w-4xl">
                    {renderContent()}
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default App;
