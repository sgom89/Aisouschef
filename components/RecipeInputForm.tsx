import React, { useState, useRef } from 'react';
import { CameraIcon, VeganIcon, GlutenFreeIcon, KetoIcon, SustainableIcon, ChefHatIcon } from './icons';
import { Preference } from '../types';

const preferencesList: Preference[] = [
    { name: 'Vegan', description: 'No animal products', icon: VeganIcon },
    { name: 'Gluten-Free', description: 'Avoids wheat, barley, and rye', icon: GlutenFreeIcon },
    { name: 'Keto', description: 'Low carb, high fat', icon: KetoIcon },
    { name: 'Sustainable', description: 'Prioritizes local and seasonal ingredients', icon: SustainableIcon },
];

interface RecipeInputFormProps {
    ingredients: string;
    onIngredientsChange: (value: string) => void;
    preferences: Preference[];
    onPreferencesChange: (preferences: Preference[]) => void;
    image: string | null;
    onImageChange: (image: string | null) => void;
    isGenerating: boolean;
    onGenerate: () => void;
}

const RecipeInputForm: React.FC<RecipeInputFormProps> = ({
    ingredients,
    onIngredientsChange,
    preferences,
    onPreferencesChange,
    image,
    onImageChange,
    isGenerating,
    onGenerate,
}) => {
    const [isCameraOpen, setIsCameraOpen] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    const handlePreferenceClick = (pref: Preference) => {
        const isSelected = preferences.some(p => p.name === pref.name);
        if (isSelected) {
            onPreferencesChange(preferences.filter(p => p.name !== pref.name));
        } else {
            onPreferencesChange([...preferences, pref]);
        }
    };

    const openCamera = async () => {
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
                setIsCameraOpen(true);
                setTimeout(() => {
                    if (videoRef.current) {
                        videoRef.current.srcObject = stream;
                    }
                }, 100);
            } catch (error) {
                console.error("Error accessing the camera", error);
                alert("Could not access the camera. Please ensure you have granted permission.");
            }
        }
    };
    
    const closeCamera = () => {
        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
        }
        setIsCameraOpen(false);
    };

    const takePhoto = () => {
        if (videoRef.current && canvasRef.current) {
            const video = videoRef.current;
            const canvas = canvasRef.current;
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const context = canvas.getContext('2d');
            if (context) {
                context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
                const dataUrl = canvas.toDataURL('image/jpeg');
                onImageChange(dataUrl);
                closeCamera();
            }
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onGenerate();
    };


    return (
        <form onSubmit={handleSubmit} className="mt-10 bg-white rounded-2xl shadow-xl border border-gray-100 p-8 space-y-12">
            <section>
                <h2 className="text-xl font-bold text-gray-800 mb-4">1. What ingredients do you have?</h2>
                <div className="grid md:grid-cols-2 gap-6 items-start">
                    <div>
                        <h3 className="font-semibold text-gray-700 mb-2">Option A: Manual Input</h3>
                        <p className="text-sm font-bold text-gray-800 mb-2">What's in your pantry?</p>
                        <div className="relative">
                            <textarea
                                name="ingredients"
                                rows={4}
                                value={ingredients}
                                onChange={(e) => onIngredientsChange(e.target.value)}
                                className="w-full p-3 pr-12 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition text-gray-700"
                                placeholder="E.g.: 2 chicken breasts, 1 red bell pepper, half onion, rice..."
                            />
                             <button type="button" onClick={openCamera} className="absolute top-3 right-3 text-gray-400 hover:text-green-600">
                                <span className="sr-only">Open camera to take a photo of ingredients</span>
                                <CameraIcon className="w-6 h-6" />
                            </button>
                        </div>
                         <p className="text-xs text-gray-500 mt-2">Separate ingredients with commas for better results.</p>
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-700 mb-2">Option B: Take a Photo</h3>
                        <div className="w-full h-40 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50 overflow-hidden">
                           {image ? (
                               <div className="relative w-full h-full">
                                    <img src={image} alt="Captured ingredients" className="w-full h-full object-cover" />
                                    <button type="button" onClick={() => onImageChange(null)} className="absolute top-1 right-1 bg-black/50 text-white rounded-full p-1 leading-none text-xl font-bold w-7 h-7 flex items-center justify-center">&times;</button>
                               </div>
                           ) : (
                             <button type="button" onClick={openCamera} className="px-5 py-2.5 bg-[#16A34A] text-white font-semibold rounded-lg shadow-sm hover:bg-[#15803D] transition-all">
                                Open Camera
                            </button>
                           )}
                        </div>
                    </div>
                </div>
            </section>

             {isCameraOpen && (
                <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4" role="dialog" aria-modal="true">
                    <div className="bg-white rounded-lg overflow-hidden w-full max-w-2xl">
                        <video ref={videoRef} autoPlay playsInline className="w-full h-auto" aria-label="Camera feed"></video>
                        <canvas ref={canvasRef} className="hidden"></canvas>
                        <div className="p-4 flex justify-center gap-4 bg-gray-100">
                           <button onClick={takePhoto} className="px-6 py-3 bg-green-600 text-white font-bold rounded-full text-lg">
                                Take Photo
                            </button>
                            <button onClick={closeCamera} className="px-6 py-3 bg-gray-300 text-gray-800 font-bold rounded-lg">
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <section>
                <h2 className="text-xl font-bold text-gray-800 mb-4">2. Any dietary preferences?</h2>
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
                        )
                    })}
                </div>
            </section>
            <div className="text-center pt-4">
                 <button
                    type="submit"
                    disabled={isGenerating}
                    className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-[#16A34A] text-white font-semibold rounded-lg shadow-md hover:bg-[#15803D] transition-all disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                    <ChefHatIcon className="w-5 h-5" />
                    Generate Recipe
                </button>
            </div>
        </form>
    );
};

export default RecipeInputForm;