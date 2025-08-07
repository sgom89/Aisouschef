import React, { useState } from 'react';
import { VeganIcon, GlutenFreeIcon, KetoIcon, SustainableIcon, WeightLossIcon, MuscleGainIcon, BalancedDietIcon, GeneratePlanIcon } from './icons';
import { Preference } from '../types';
import { PlanGenerationInputs } from '../services/geminiService';

const preferencesList: Preference[] = [
    { name: 'Vegan', description: 'No animal products', icon: VeganIcon },
    { name: 'Gluten-Free', description: 'Avoids wheat, barley, and rye', icon: GlutenFreeIcon },
    { name: 'Keto', description: 'Low carb, high fat', icon: KetoIcon },
    { name: 'Sustainable', description: 'Prioritizes local and seasonal ingredients', icon: SustainableIcon },
];

interface Objective {
    name: string;
    description: string;
    icon: React.FC<React.SVGProps<SVGSVGElement>>;
}

const objectivesList: Objective[] = [
    { name: 'Weight Loss', description: 'Low-calorie and nutritious plan', icon: WeightLossIcon },
    { name: 'Muscle Gain', description: 'High in protein and energy', icon: MuscleGainIcon },
    { name: 'Balanced Diet', description: 'Variety and health in every dish', icon: BalancedDietIcon },
];

type Duration = 'Weekly' | 'Monthly';

interface PlanInputFormProps {
    isGenerating: boolean;
    onGeneratePlan: (inputs: PlanGenerationInputs) => void;
}

const PlanInputForm: React.FC<PlanInputFormProps> = ({ isGenerating, onGeneratePlan }) => {
    const [duration, setDuration] = useState<Duration>('Weekly');
    const [objective, setObjective] = useState<string>('Balanced Diet');
    const [preferences, setPreferences] = useState<Preference[]>([]);
    const [allergies, setAllergies] = useState<string>('');

    const handlePreferenceClick = (pref: Preference) => {
        const isSelected = preferences.some(p => p.name === pref.name);
        if (isSelected) {
            setPreferences(preferences.filter(p => p.name !== pref.name));
        } else {
            setPreferences([...preferences, pref]);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onGeneratePlan({
            duration,
            objective,
            preferences: preferences.map(p => p.name),
            allergies
        });
    };

    return (
        <form onSubmit={handleSubmit} className="mt-10 bg-white rounded-2xl shadow-xl border border-gray-100 p-8 space-y-12">
            <section>
                <h2 className="text-xl font-bold text-gray-800 mb-4">1. Plan Duration</h2>
                <div className="flex bg-gray-100 rounded-lg p-1">
                    <button type="button" onClick={() => setDuration('Weekly')} className={`flex-1 py-2 rounded-md text-sm font-semibold transition-colors ${duration === 'Weekly' ? 'bg-white shadow text-green-600' : 'text-gray-500 hover:bg-gray-200'}`}>Weekly</button>
                    <button type="button" onClick={() => setDuration('Monthly')} className={`flex-1 py-2 rounded-md text-sm font-semibold transition-colors ${duration === 'Monthly' ? 'bg-white shadow text-green-600' : 'text-gray-500 hover:bg-gray-200'}`}>Monthly</button>
                </div>
            </section>
            
            <section>
                <h2 className="text-xl font-bold text-gray-800 mb-4">2. What is your goal?</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {objectivesList.map((obj) => {
                        const isSelected = objective === obj.name;
                        return (
                             <button
                                key={obj.name}
                                type="button"
                                onClick={() => setObjective(obj.name)}
                                aria-pressed={isSelected}
                                className={`p-4 border rounded-xl text-center transition-all duration-200 flex flex-col items-center justify-start ${isSelected ? 'bg-green-50 border-green-500 shadow-md ring-2 ring-green-400' : 'bg-white border-gray-200 hover:border-gray-400'}`}
                            >
                                <div className={`h-12 w-12 rounded-full flex items-center justify-center mb-3 transition-colors ${isSelected ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-600'}`}>
                                    <obj.icon className="w-6 h-6" />
                                </div>
                                <p className="font-bold text-gray-800">{obj.name}</p>
                                <p className="text-xs text-gray-500 mt-1 flex-grow">{obj.description}</p>
                            </button>
                        );
                    })}
                </div>
            </section>

            <section>
                <h2 className="text-xl font-bold text-gray-800 mb-4">3. Any dietary preferences?</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {preferencesList.map((pref) => {
                        const isSelected = preferences.some(p => p.name === pref.name);
                        return (
                            <button
                                key={pref.name}
                                type="button"
                                onClick={() => handlePreferenceClick(pref)}
                                aria-pressed={isSelected}
                                className={`p-4 border rounded-xl text-center transition-all duration-200 flex flex-col items-center justify-start ${isSelected ? 'bg-green-50 border-green-500 shadow-md ring-2 ring-green-400' : 'bg-white border-gray-200 hover:border-gray-400'}`}
                            >
                                <div className={`h-12 w-12 rounded-full flex items-center justify-center mb-3 transition-colors ${isSelected ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-600'}`}>
                                    <pref.icon className="w-6 h-6" />
                                </div>
                                <p className="font-bold text-gray-800">{pref.name}</p>
                                <p className="text-xs text-gray-500 mt-1 flex-grow">{pref.description}</p>
                            </button>
                        );
                    })}
                </div>
            </section>

            <section>
                <h2 className="text-xl font-bold text-gray-800 mb-4">4. Allergies or ingredients to avoid?</h2>
                <div>
                     <textarea
                        name="allergies"
                        rows={3}
                        value={allergies}
                        onChange={(e) => setAllergies(e.target.value)}
                        className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition text-gray-700"
                        placeholder="e.g., Peanuts, shellfish, lactose, cilantro..."
                    />
                    <p className="text-xs text-gray-500 mt-2">Separate with commas.</p>
                </div>
            </section>

            <div className="text-center pt-4">
                <button
                    type="submit"
                    disabled={isGenerating}
                    className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-[#16A34A] text-white font-semibold rounded-lg shadow-md hover:bg-[#15803D] transition-all disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                    <GeneratePlanIcon className="w-5 h-5" />
                    Generate {duration} Plan
                </button>
            </div>

        </form>
    );
};

export default PlanInputForm;