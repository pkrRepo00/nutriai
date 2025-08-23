import { GoogleGenAI } from "@google/genai";
import { LoggedFood, RdaSet } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getWeeklyInsight = async (loggedFoods: LoggedFood[], rdas: RdaSet): Promise<string> => {
    // 1. Filter foods for the last 7 days
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const recentFoods = loggedFoods.filter(food => new Date(food.date) >= sevenDaysAgo);

    if (recentFoods.length < 3) {
        return "Log a few more meals this week to get your first health insight!";
    }

    // 2. Calculate average daily intake
    const uniqueDays = new Set(recentFoods.map(f => f.date)).size;
    const totals = recentFoods.reduce((acc, food) => {
        Object.entries(food.vitamins).forEach(([key, value]) => {
            if (!acc[key]) acc[key] = 0;
            acc[key] += value.amount;
        });
        Object.entries(food.minerals).forEach(([key, value]) => {
            if (!acc[key]) acc[key] = 0;
            acc[key] += value.amount;
        });
        return acc;
    }, {} as Record<string, number>);
    
    const averages: Record<string, number> = {};
    for (const key in totals) {
        averages[key] = totals[key] / uniqueDays;
    }

    // 3. Construct a detailed summary for the AI
    let dataSummary = "User's average daily intake vs. goal over the last 7 days:\n";
    const allNutrients = {...rdas.vitamins, ...rdas.minerals};
    
    Object.entries(allNutrients).forEach(([name, goal]) => {
        const avgAmount = averages[name] || 0;
        dataSummary += `- ${name}: Consumed avg. ${avgAmount.toFixed(1)} ${goal.unit}, Goal is ${goal.amount} ${goal.unit}.\n`;
    });

    const prompt = `
        You are an encouraging and insightful AI nutrition coach.
        Based on the following summary of the user's average nutrient intake over the past week, provide a short, positive, and actionable insight.

        Your response MUST:
        1. Be concise (2-3 sentences max).
        2. Start by praising one specific thing the user is doing well (e.g., "Great job on consistently meeting your Vitamin C goal!").
        3. Offer ONE simple, actionable tip for improvement on a nutrient they are falling short on (e.g., "To boost your iron, try adding some spinach to your eggs.").
        4. Do not be overly technical or robotic. Be friendly and supportive.
        5. Respond ONLY with the insight text, no extra formatting or conversational filler.

        Here is the user's data:
        ${dataSummary}
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                temperature: 0.5,
            }
        });

        const insight = response.text;
        if (!insight) {
            throw new Error("The AI could not generate an insight.");
        }
        return insight.trim();

    } catch (error) {
        console.error("Error fetching weekly insight from AI:", error);
        throw new Error("Sorry, I couldn't generate a health insight right now. Please try again later.");
    }
};