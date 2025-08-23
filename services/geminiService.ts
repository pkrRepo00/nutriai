import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { FoodItem, NutrientDetail } from '../types';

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

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    foodName: { 
      type: Type.STRING,
      description: "The name of the food item identified, e.g., 'Grilled Chicken Breast' or 'Apple'."
    },
    quantity: { 
      type: Type.NUMBER,
      description: "The quantity of the food item, e.g., 150 or 2."
    },
    unit: {
      type: Type.STRING,
      description: "The unit of measurement for the quantity, e.g., 'g', 'oz', 'cup', 'large', 'slice'."
    },
    calories: { 
      type: Type.NUMBER,
      description: "Total calories for the specified quantity of the food."
    },
    protein: { 
      type: Type.NUMBER,
      description: "Total protein in grams (g) for the specified quantity."
    },
    carbs: { 
      type: Type.NUMBER,
      description: "Total carbohydrates in grams (g) for the specified quantity."
    },
    fat: { 
      type: Type.NUMBER,
      description: "Total fat in grams (g) for the specified quantity."
    },
    fiber: { 
      type: Type.NUMBER,
      description: "Total fiber in grams (g) for the specified quantity."
    },
    vitamins: {
        type: Type.OBJECT,
        description: "An object containing key vitamins as defined in the prompt. The key should be the vitamin name (e.g., 'Vitamin C', 'Vitamin D'). If a vitamin is not present, omit its key from the object.",
        properties: {
            "Vitamin A": nutrientDetailSchema,
            "Vitamin C": nutrientDetailSchema,
            "Vitamin D": nutrientDetailSchema,
            "Vitamin E": nutrientDetailSchema,
            "Vitamin K": nutrientDetailSchema,
            "Thiamin (B1)": nutrientDetailSchema,
            "Riboflavin (B2)": nutrientDetailSchema,
            "Niacin (B3)": nutrientDetailSchema,
            "Vitamin B6": nutrientDetailSchema,
            "Folate (B9)": nutrientDetailSchema,
            "Vitamin B12": nutrientDetailSchema,
        },
    },
    minerals: {
        type: Type.OBJECT,
        description: "An object containing key minerals as defined in the prompt. The key should be the mineral name (e.g., 'Iron', 'Calcium'). If a mineral is not present, omit its key from the object.",
        properties: {
            "Calcium": nutrientDetailSchema,
            "Iron": nutrientDetailSchema,
            "Magnesium": nutrientDetailSchema,
            "Potassium": nutrientDetailSchema,
            "Zinc": nutrientDetailSchema,
            "Sodium": nutrientDetailSchema,
            "Selenium": nutrientDetailSchema,
        },
    },
    smartTip: {
        type: Type.STRING,
        description: "A single, concise, and helpful nutritional tip related to the food item. E.g., 'Rich in Omega-3 fatty acids which are great for brain health.'",
    },
    isEstimate: {
        type: Type.BOOLEAN,
        description: "Set to true if the user's query was vague (e.g., 'a salad', 'some soup') and you had to make significant assumptions about ingredients or portion size. Otherwise, set to false."
    }
  },
  required: ["foodName", "quantity", "unit", "calories", "protein", "carbs", "fat", "vitamins", "minerals"],
};

export const getNutritionInfo = async (query: string): Promise<FoodItem> => {
  const prompt = `
    You are a highly accurate nutritional analysis AI. Analyze the user's food query: "${query}".

    Your task is to:
    1.  Identify all food items and calculate the combined, total nutritional information for ALL of them.
    2.  Summarize the food items in the 'foodName' field.
    3.  Provide a detailed breakdown of macros (calories, protein, carbs, fat, fiber).
    4.  Provide a detailed breakdown of micronutrients (vitamins and minerals). For these, you MUST follow two rules:
        a.  Use the exact keys specified below. If a nutrient from this list is not present in the food, omit its key from the response.
            - Vitamins: "Vitamin A", "Vitamin C", "Vitamin D", "Vitamin E", "Vitamin K", "Thiamin (B1)", "Riboflavin (B2)", "Niacin (B3)", "Vitamin B6", "Folate (B9)", "Vitamin B12".
            - Minerals: "Calcium", "Iron", "Magnesium", "Potassium", "Zinc", "Sodium", "Selenium".
        b.  Use the standard units specified below.
            - Use 'mg' for: Vitamin C, Vitamin E, Thiamin (B1), Riboflavin (B2), Niacin (B3), Vitamin B6, Calcium, Iron, Magnesium, Potassium, Zinc, Sodium.
            - Use 'mcg' for: Vitamin A, Vitamin D, Vitamin K, Folate (B9), Vitamin B12, Selenium.
    5.  Respond ONLY with a single, raw JSON object that strictly adheres to the provided schema. Do not include any markdown formatting (like \`\`\`json\`), comments, or any text outside of the JSON object.
    6.  Ensure all top-level required fields ("foodName", "quantity", "unit", "calories", "protein", "carbs", "fat", "vitamins", "minerals") are present. If a nutrient amount is zero, use the number 0. If no vitamins or minerals are found, return empty objects {} for them.
    7.  If the query is ambiguous (e.g., 'an apple'), use a common standard (e.g., '1 medium apple') and set the 'isEstimate' flag to true. If the query is specific, set 'isEstimate' to false.
    8.  Provide a 'smartTip' - a single, short, encouraging, and helpful piece of nutritional advice related to the food's primary benefits.

    Example Query: "2 boiled eggs and 1 slice of whole wheat toast with butter"
    Example foodName: "2 boiled eggs, 1 slice of whole wheat toast, butter"
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.2,
      },
    });

    const jsonString = response.text.trim();
    
    // The Gemini API with JSON schema should return a valid JSON string.
    // We parse it to ensure it conforms to our FoodItem interface.
    const parsedJson = JSON.parse(jsonString);

    // Basic validation
    if (!parsedJson.foodName || typeof parsedJson.calories !== 'number') {
        throw new Error("Received malformed data from AI.");
    }
    
    // Ensure fiber is not null/undefined if not returned by AI
    if (typeof parsedJson.fiber !== 'number') {
        parsedJson.fiber = 0;
    }
    
    return parsedJson as FoodItem;

  } catch (error) {
    console.error("Error fetching or parsing nutrition data:", error);
    throw new Error(
      "Could not retrieve nutrition information. The AI may be unable to process this request, or an API error occurred."
    );
  }
};


export const getFoodDescriptionFromImage = async (base64Data: string, mimeType: string): Promise<string> => {
  const imagePart = {
    inlineData: {
      data: base64Data,
      mimeType,
    },
  };

  const textPart = {
    text: `Analyze the image and describe all the food items present in a single line, suitable for a nutrition analysis query. Be specific about quantities if you can estimate them. For example: 'A bowl of oatmeal with blueberries and a glass of orange juice'.`,
  };

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts: [imagePart, textPart] },
      config: {
        temperature: 0.3,
      }
    });

    const description = response.text;
    if (!description) {
      throw new Error("AI could not identify the food in the image.");
    }
    return description.trim();
  } catch(error) {
     console.error("Error analyzing food image:", error);
    throw new Error(
      "Could not analyze the image. Please try another photo or describe the meal manually."
    );
  }
}