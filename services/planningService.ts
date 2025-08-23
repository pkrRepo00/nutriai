
import { GoogleGenAI, Type } from "@google/genai";
import { MealPlan, MacroGoals } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const nutrientDetailSchema = {
    type: Type.OBJECT,
    properties: {
        amount: { type: Type.NUMBER },
        unit: { type: Type.STRING },
    },
    required: ["amount", "unit"],
};

const mealPlanItemSchema = {
    type: Type.OBJECT,
    properties: {
        name: { type: Type.STRING, description: "A creative and descriptive name for the meal." },
        calories: { type: Type.NUMBER, description: "Estimated calories for this meal." },
        description: { type: Type.STRING, description: "A brief, one-sentence description of the meal." },
        protein: { type: Type.NUMBER, description: "Estimated protein in grams." },
        carbs: { type: Type.NUMBER, description: "Estimated carbohydrates in grams." },
        fat: { type: Type.NUMBER, description: "Estimated fat in grams." },
        vitamins: {
            type: Type.OBJECT,
            description: "An object containing key vitamins. Omit any vitamin not prominent in the meal.",
            properties: {
                "Vitamin A": nutrientDetailSchema, "Vitamin C": nutrientDetailSchema,
                "Vitamin D": nutrientDetailSchema, "Vitamin B6": nutrientDetailSchema,
                "Folate (B9)": nutrientDetailSchema, "Vitamin B12": nutrientDetailSchema,
            },
        },
        minerals: {
            type: Type.OBJECT,
            description: "An object containing key minerals. Omit any mineral not prominent in the meal.",
            properties: {
                "Calcium": nutrientDetailSchema, "Iron": nutrientDetailSchema,
                "Magnesium": nutrientDetailSchema, "Potassium": nutrientDetailSchema,
                "Zinc": nutrientDetailSchema,
            },
        },
        ingredients: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "A list of ingredients with precise amounts, e.g., '150g chicken breast'."
        },
        instructions: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Step-by-step cooking instructions for the recipe."
        }
    },
    required: ["name", "calories", "description", "protein", "carbs", "fat", "vitamins", "minerals", "ingredients", "instructions"]
};

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        breakfast: mealPlanItemSchema,
        lunch: mealPlanItemSchema,
        dinner: mealPlanItemSchema,
        snacks: mealPlanItemSchema,
        totalCalories: { type: Type.NUMBER, description: "The sum of calories from all meals. Should be close to the user's goal." },
    },
    required: ["breakfast", "lunch", "dinner", "snacks", "totalCalories"]
};

export const generateMealPlan = async (calorieGoal: number, macroGoals: MacroGoals, userQuery?: string): Promise<MealPlan> => {
    const userPreferencePrompt = userQuery
      ? `Additionally, the user has specified the following preferences: "${userQuery}". Please ensure the meal plan strictly adheres to these requirements.`
      : "The user has not specified any additional preferences.";
    
    const prompt = `
        You are an expert nutritionist and chef AI.
        Generate a healthy, balanced, and creative one-day meal plan for a user with the following daily goals:
        - Calorie Target: ${calorieGoal} kcal
        - Protein: ${macroGoals.protein}g
        - Carbohydrates: ${macroGoals.carbs}g
        - Fat: ${macroGoals.fat}g

        ${userPreferencePrompt}

        Your task is to:
        1. Create a plan with Breakfast, Lunch, Dinner, and Snacks.
        2. For EACH meal, provide a detailed nutritional breakdown AND a full recipe. The recipe must include a list of ingredients with precise amounts (e.g., "1 tbsp olive oil") and step-by-step cooking instructions.
        3. The total calories of the plan should be as close as possible to the user's target.
        4. Make the meal names appealing and the descriptions brief.
        5. For vitamins and minerals, only include the most prominent ones for that specific meal. If a nutrient is not present, omit its key. Use standard units (mg, mcg).
        6. Respond ONLY with a single, raw JSON object that strictly adheres to the provided schema. Do not include any markdown, comments, or other text.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
                temperature: 0.7,
            },
        });

        const jsonString = response.text.trim();
        const parsedJson = JSON.parse(jsonString);

        if (!parsedJson.breakfast || typeof parsedJson.totalCalories !== 'number') {
            throw new Error("Received malformed meal plan data from AI.");
        }
        
        return parsedJson as MealPlan;

    } catch (error) {
        console.error("Error generating meal plan:", error);
        throw new Error("Could not generate a meal plan. The AI may be busy, or an API error occurred. Please try again in a moment.");
    }
};
