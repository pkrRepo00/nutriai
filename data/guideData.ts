
export interface NutrientCardData {
  name: string;
  function: string;
  sources: string[];
  dailyGoal: string;
  deficiencySigns: string[];
  tooltip: string;
}

const guideData = {
  nutrientGuides: {
    Vitamins: [
      {
        name: "Vitamin A",
        function: "Essential for vision, immune function, and cell growth.",
        sources: ["Carrots", "Sweet Potatoes", "Spinach", "Kale"],
        dailyGoal: "700-900 mcg/day",
        deficiencySigns: ["Night blindness", "Dry eyes", "Weak immunity"],
        tooltip: "A single sweet potato can provide over 100% of your daily Vitamin A!"
      },
      {
        name: "Vitamin C",
        function: "Supports immunity, skin health, and collagen production.",
        sources: ["Citrus fruits", "Bell peppers", "Strawberries", "Broccoli"],
        dailyGoal: "75-90 mg/day",
        deficiencySigns: ["Fatigue", "Weak immunity", "Slow wound healing"],
        tooltip: "Boost your immunity by adding 1 orange or 1 red bell pepper daily."
      },
      {
        name: "Vitamin D",
        function: "Crucial for bone health and calcium absorption.",
        sources: ["Sunlight", "Fatty fish (salmon)", "Fortified milk", "Mushrooms"],
        dailyGoal: "15-20 mcg/day",
        deficiencySigns: ["Bone pain", "Muscle weakness", "Fatigue"],
        tooltip: "Just 15 minutes of sun exposure can help you meet your Vitamin D needs!"
      },
      {
        name: "Vitamin B12",
        function: "Important for nerve function and red blood cell formation.",
        sources: ["Meat", "Fish", "Dairy products", "Fortified cereals"],
        dailyGoal: "2.4 mcg/day",
        deficiencySigns: ["Fatigue", "Numbness", "Memory problems"],
        tooltip: "Often a focus for vegetarians and vegans; look for fortified foods."
      },
    ],
    Minerals: [
      {
        name: "Iron",
        function: "Carries oxygen in the blood; essential for energy.",
        sources: ["Red meat", "Spinach", "Lentils", "Fortified cereals"],
        dailyGoal: "8-18 mg/day",
        deficiencySigns: ["Fatigue", "Shortness of breath", "Pale skin"],
        tooltip: "Pair iron-rich plant foods with Vitamin C (like lemon juice on spinach) to boost absorption."
      },
      {
        name: "Calcium",
        function: "Builds and maintains strong bones and teeth.",
        sources: ["Dairy products", "Fortified plant milks", "Tofu", "Leafy greens"],
        dailyGoal: "1000-1200 mg/day",
        deficiencySigns: ["Muscle cramps", "Brittle nails", "Bone fractures"],
        tooltip: "A glass of milk and a serving of yogurt can get you halfway to your daily goal."
      },
      {
        name: "Magnesium",
        function: "Involved in over 300 biochemical reactions in the body.",
        sources: ["Almonds", "Spinach", "Black beans", "Avocado"],
        dailyGoal: "320-420 mg/day",
        deficiencySigns: ["Muscle twitching", "Fatigue", "Irregular heartbeat"],
        tooltip: "A handful of almonds makes for a magnesium-rich snack."
      },
       {
        name: "Potassium",
        function: "Helps regulate fluid balance, muscle contractions, and nerve signals.",
        sources: ["Bananas", "Potatoes", "Spinach", "Avocado"],
        dailyGoal: "2600-3400 mg/day",
        deficiencySigns: ["Weakness", "Fatigue", "Muscle cramps"],
        tooltip: "A medium banana provides about 10% of your daily potassium needs."
      },
    ],
    Fats: [
      {
        name: "Unsaturated Fats",
        function: "Heart-healthy fats that can lower bad cholesterol.",
        sources: ["Avocado", "Olive oil", "Nuts (almonds, walnuts)", "Seeds (chia, flax)"],
        dailyGoal: "20-35% of total calories",
        deficiencySigns: ["Dry skin", "Hair loss", "Hormone imbalances"],
        tooltip: "Swap butter for olive oil or avocado for a heart-healthy boost."
      },
       {
        name: "Saturated Fats",
        function: "Primarily found in animal products. Should be consumed in moderation.",
        sources: ["Red meat", "Butter", "Cheese", "Coconut oil"],
        dailyGoal: "<10% of total calories",
        deficiencySigns: ["N/A (Excess is the concern)"],
        tooltip: "Limit saturated fats to protect your heart health. Choose lean meats and low-fat dairy."
      },
    ],
    Protein: [
       {
        name: "Complete Protein",
        function: "Provides all essential amino acids for muscle repair and growth.",
        sources: ["Meat", "Poultry", "Fish", "Eggs", "Dairy", "Quinoa", "Tofu"],
        dailyGoal: "0.8g per kg of body weight (or more for active individuals)",
        deficiencySigns: ["Muscle loss", "Weakness", "Slow recovery"],
        tooltip: "Aim for a palm-sized portion of a complete protein source with each meal."
      },
       {
        name: "Plant-Based Protein",
        function: "Excellent sources of protein for vegetarians and vegans.",
        sources: ["Lentils", "Chickpeas", "Beans", "Tofu", "Nuts", "Seeds"],
        dailyGoal: "Combine sources to get all essential amino acids.",
        deficiencySigns: ["Muscle loss", "Weakness", "Slow recovery"],
        tooltip: "Combine foods like rice and beans to form a complete protein!"
      },
    ],
    Carbs: [
        {
        name: "Complex Carbs",
        function: "Slow-releasing energy source, high in fiber.",
        sources: ["Oats", "Brown rice", "Quinoa", "Sweet potatoes", "Whole grains"],
        dailyGoal: "45-65% of total calories",
        deficiencySigns: ["Fatigue", "Brain fog", "Lack of energy"],
        tooltip: "Choose complex carbs for sustained energy. A fist-sized portion is a good start."
      },
       {
        name: "Simple Carbs",
        function: "Quick source of energy, but often lack nutrients. Best in moderation.",
        sources: ["Sugar", "White bread", "Pastries", "Soda"],
        dailyGoal: "Limit as much as possible.",
        deficiencySigns: ["N/A (Excess is the concern)"],
        tooltip: "Great for a quick energy boost before a workout, but limit otherwise."
      },
    ]
  },
  mealTips: {
    swaps: [
      { from: "White Rice", to: "Brown rice or quinoa for more fiber." },
      { from: "Butter", to: "Olive oil or avocado for healthier fats." },
      { from: "Soda", to: "Sparkling water or herbal tea to cut sugar." },
      { from: "Sugary Cereal", to: "Oatmeal with berries for sustained energy." },
    ],
    timing: [
        "Eat a protein-rich breakfast to stay full and focused.",
        "Have a light snack (carbs + protein) 30-60 minutes before a workout.",
        "Refuel with protein and carbs within an hour after your workout to aid recovery.",
        "Try to eat your last meal 2-3 hours before bed for better sleep and digestion."
    ]
  },
  loggingGuide: [
      { method: "Text Entry", tip: "Be descriptive! Type what you ate, e.g., '150g grilled chicken + 1 cup broccoli'." },
      { method: "Photo Upload", tip: "Snap a clear picture of your meal and let the AI identify the nutrients for you." },
      { method: "Review & Adjust", tip: "AI provides an estimate. You can manually adjust quantities for perfect accuracy." },
  ],
  lifestyleTips: [
      { title: "Post-Workout Snack", content: "A protein shake with a banana or a bowl of Greek yogurt with berries helps muscles recover." },
      { title: "Hydration is Key", content: "Aim to drink around 8 glasses (2-3 liters) of water daily for optimal energy and health." },
      { title: "Beat the Desk Slump", content: "Do 2-3 minutes of simple stretches every hour, like shoulder rolls and seated twists." },
      { title: "Prioritize Sleep", content: "Aim for 7-9 hours of quality sleep per night to support fat loss, muscle recovery, and hormone balance." },
  ]
};

export type NutrientCategory = keyof typeof guideData.nutrientGuides;

export { guideData };
