import { GoogleGenAI } from "@google/genai";
import { recipeSchema, Recipe, mealPlanSchema, MealPlan } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// For Recipe Generation
export interface RecipeGenerationInputs {
    ingredients?: string;
    preferences?: string[];
    image?: string | null; // base64 string
}

const fileToGenerativePart = (base64: string, mimeType: string) => {
    return {
        inlineData: {
            data: base64.split(',')[1],
            mimeType
        },
    };
};

export const generateRecipe = async (inputs: RecipeGenerationInputs): Promise<Recipe> => {
    try {
        const { ingredients, preferences, image } = inputs;

        const promptParts: ({ text: string; } | { inlineData: { data: string; mimeType: string; } })[] = [];

        let basePromptText = "Generate a recipe.";
        if (image) {
            promptParts.push(fileToGenerativePart(image, "image/jpeg"));
            basePromptText = "Based on the ingredients in this image" + (ingredients ? ` and the following list: ${ingredients}` : "") + ", generate a recipe.";
        } else if (ingredients) {
            basePromptText = `Based on the following ingredients: ${ingredients}, generate a recipe.`;
        }
        
        promptParts.push({ text: basePromptText });
        
        if (preferences && preferences.length > 0) {
            promptParts.push({ text: `The recipe must also meet these dietary preferences: ${preferences.join(', ')}.`});
        }
        
        promptParts.push({text: `Please also consider that the user is an 'Intermediate' cook and is looking for a 'Quick weeknight dinner'.`});


        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: promptParts },
            config: {
                systemInstruction: "You are an expert chef and culinary assistant named 'AI Sous-Chef'. Your task is to create delicious, easy-to-follow recipes based on user-provided inputs (which can be images of ingredients). Always respond in valid JSON format according to the provided schema. Be creative and inspiring.",
                responseMimeType: 'application/json',
                responseSchema: recipeSchema,
            }
        });

        const jsonText = response.text.trim();
        const recipeData: Recipe = JSON.parse(jsonText);
        
        return recipeData;

    } catch (error) {
        console.error("Error generating recipe from Gemini API:", error);
        if (error instanceof Error && error.message.includes('JSON')) {
             throw new Error("The AI returned an invalid format. Please try refining your request.");
        }
        throw new Error("Failed to generate recipe. The AI may be busy or the request could not be processed.");
    }
};

// For Plan Generation
export interface PlanGenerationInputs {
    duration: string;
    objective: string;
    preferences: string[];
    allergies: string;
}

export const generatePlan = async (inputs: PlanGenerationInputs): Promise<MealPlan> => {
    try {
        const { duration, objective, preferences, allergies } = inputs;

        const prompt = `
            Create a ${duration} meal plan for a user whose main objective is "${objective}".
            If the duration is 'Weekly', create a plan for 7 days, from Monday to Sunday.
            The user has the following dietary preferences: ${preferences.length > 0 ? preferences.join(', ') : 'None'}.
            The user has the following allergies or ingredients to avoid: ${allergies ? allergies : 'None'}.
            
            For each day, provide varied and healthy options for breakfast, lunch, and dinner.
            Each meal (breakfast, lunch, dinner) must include:
            1. A title.
            2. A short description.
            3. A list of ingredients with quantities.
            4. Step-by-step preparation instructions.

            The meals should align with the user's objective. For example, 'Weight Loss' should have low-calorie meals, and 'Muscle Gain' should be high in protein.
            
            Finally, create a consolidated weekly shopping list that includes all the ingredients needed for all the meals for the entire week.
            
            Please generate a complete plan with a title, daily plans from Monday to Sunday, and the shopping list.
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                systemInstruction: "You are an expert nutritionist and meal planner named 'AI Sous-Chef'. Your task is to create structured, healthy, and appealing meal plans based on user goals and dietary restrictions. Always respond in valid JSON format according to the provided schema.",
                responseMimeType: 'application/json',
                responseSchema: mealPlanSchema,
            }
        });

        const jsonText = response.text.trim();
        const planData: MealPlan = JSON.parse(jsonText);

        return planData;

    } catch (error) {
        console.error("Error generating meal plan from Gemini API:", error);
         if (error instanceof Error && error.message.includes('JSON')) {
             throw new Error("The AI returned an invalid format. Please try refining your request.");
        }
        throw new Error("Failed to generate meal plan. The AI may be busy or the request could not be processed.");
    }
}