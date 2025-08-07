import { Type } from "@google/genai";
import React from "react";

// For Recipe Feature
export interface Recipe {
    title: string;
    description:string;
    prepTime: string;
    cookTime: string;
    servings: string;
    ingredients: string[];
    instructions: string[];
    platingSuggestion: string;
}

export const recipeSchema = {
    type: Type.OBJECT,
    properties: {
        title: { type: Type.STRING, description: "The creative and descriptive name of the recipe." },
        description: { type: Type.STRING, description: "A brief, enticing summary of the dish." },
        prepTime: { type: Type.STRING, description: "Estimated preparation time (e.g., '15 minutes')." },
        cookTime: { type: Type.STRING, description: "Estimated cooking time (e.g., '30 minutes')." },
        servings: { type: Type.STRING, description: "How many people the recipe serves (e.g., '2-4 servings')." },
        ingredients: {
            type: Type.ARRAY,
            description: "A comprehensive list of all ingredients required for the recipe, including precise quantities.",
            items: { type: Type.STRING }
        },
        instructions: {
            type: Type.ARRAY,
            description: "Clear, step-by-step cooking instructions from start to finish.",
            items: { type: Type.STRING }
        },
        platingSuggestion: {
            type: Type.STRING,
            description: "A creative tip on how to plate and present the final dish for a beautiful presentation."
        }
    },
    required: ["title", "description", "prepTime", "cookTime", "servings", "ingredients", "instructions", "platingSuggestion"]
};

// Shared
export interface Preference {
    name: string;
    description: string;
    icon: React.FC<React.SVGProps<SVGSVGElement>>;
}

// For Plan Feature
export interface Meal {
    title: string;
    description: string;
    ingredients: string[];
    instructions: string[];
}

export interface DailyPlan {
    day: string;
    breakfast: Meal;
    lunch: Meal;
    dinner: Meal;
}

export interface MealPlan {
    title: string;
    duration: string;
    dailyPlans: DailyPlan[];
    shoppingList: string[];
}

export const mealPlanSchema = {
    type: Type.OBJECT,
    properties: {
        title: { type: Type.STRING, description: "A catchy title for the meal plan based on the user's objective and preferences." },
        duration: { type: Type.STRING, description: "The duration of the plan, e.g., 'Weekly' or 'Monthly'." },
        dailyPlans: {
            type: Type.ARRAY,
            description: "An array of daily meal plans.",
            items: {
                type: Type.OBJECT,
                properties: {
                    day: { type: Type.STRING, description: "The day of the week (e.g., 'Monday', 'Tuesday') or day number for a monthly plan." },
                    breakfast: {
                        type: Type.OBJECT,
                        properties: {
                            title: { type: Type.STRING, description: "Name of the breakfast meal." },
                            description: { type: Type.STRING, description: "A short description of the breakfast." },
                            ingredients: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of ingredients for breakfast." },
                            instructions: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of instructions for breakfast." },
                        },
                        required: ["title", "description", "ingredients", "instructions"]
                    },
                    lunch: {
                        type: Type.OBJECT,
                        properties: {
                            title: { type: Type.STRING, description: "Name of the lunch meal." },
                            description: { type: Type.STRING, description: "A short description of the lunch." },
                            ingredients: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of ingredients for lunch." },
                            instructions: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of instructions for lunch." },
                        },
                        required: ["title", "description", "ingredients", "instructions"]
                    },
                    dinner: {
                        type: Type.OBJECT,
                        properties: {
                            title: { type: Type.STRING, description: "Name of the dinner meal." },
                            description: { type: Type.STRING, description: "A short description of the dinner." },
                            ingredients: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of ingredients for dinner." },
                            instructions: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of instructions for dinner." },
                        },
                        required: ["title", "description", "ingredients", "instructions"]
                    }
                },
                required: ["day", "breakfast", "lunch", "dinner"]
            }
        },
        shoppingList: {
            type: Type.ARRAY,
            description: "A consolidated list of all ingredients needed for the entire week's meal plan.",
            items: { type: Type.STRING }
        }
    },
    required: ["title", "duration", "dailyPlans", "shoppingList"]
};