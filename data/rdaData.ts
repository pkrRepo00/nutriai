import { RdaSet } from '../types';

// Data sourced from National Institutes of Health (NIH) and other public health resources.
// Represents general recommendations for healthy individuals.

const RDA_DEFAULTS: RdaSet = {
  vitamins: {
    "Vitamin A": { amount: 900, unit: 'mcg' }, // RAE
    "Vitamin C": { amount: 90, unit: 'mg' },
    "Vitamin D": { amount: 15, unit: 'mcg' },
    "Vitamin E": { amount: 15, unit: 'mg' },
    "Vitamin K": { amount: 120, unit: 'mcg' },
    "Thiamin (B1)": { amount: 1.2, unit: 'mg' },
    "Riboflavin (B2)": { amount: 1.3, unit: 'mg' },
    "Niacin (B3)": { amount: 16, unit: 'mg' },
    "Vitamin B6": { amount: 1.3, unit: 'mg' },
    "Folate (B9)": { amount: 400, unit: 'mcg' }, // DFE
    "Vitamin B12": { amount: 2.4, unit: 'mcg' },
  },
  minerals: {
    "Calcium": { amount: 1000, unit: 'mg' },
    "Iron": { amount: 8, unit: 'mg' },
    "Magnesium": { amount: 420, unit: 'mg' },
    "Potassium": { amount: 3400, unit: 'mg' },
    "Zinc": { amount: 11, unit: 'mg' },
    "Sodium": { amount: 1500, unit: 'mg' },
    "Selenium": { amount: 55, unit: 'mcg' },
  },
};

const female_19_50: RdaSet = {
    vitamins: {
        ...RDA_DEFAULTS.vitamins,
        "Vitamin A": { amount: 700, unit: 'mcg' },
        "Vitamin C": { amount: 75, unit: 'mg' },
        "Thiamin (B1)": { amount: 1.1, unit: 'mg' },
        "Riboflavin (B2)": { amount: 1.1, unit: 'mg' },
        "Niacin (B3)": { amount: 14, unit: 'mg' },
    },
    minerals: {
        ...RDA_DEFAULTS.minerals,
        "Iron": { amount: 18, unit: 'mg' },
        "Magnesium": { amount: 320, unit: 'mg' },
        "Potassium": { amount: 2600, unit: 'mg' },
        "Zinc": { amount: 8, unit: 'mg' },
    }
};

const female_51_plus: RdaSet = {
     vitamins: {
        ...RDA_DEFAULTS.vitamins,
        "Vitamin A": { amount: 700, unit: 'mcg' },
        "Vitamin C": { amount: 75, unit: 'mg' },
        "Thiamin (B1)": { amount: 1.1, unit: 'mg' },
        "Riboflavin (B2)": { amount: 1.1, unit: 'mg' },
        "Niacin (B3)": { amount: 14, unit: 'mg' },
        "Vitamin B6": { amount: 1.5, unit: 'mg' },
        "Vitamin D": { amount: 20, unit: 'mcg' },
    },
    minerals: {
        ...RDA_DEFAULTS.minerals,
        "Iron": { amount: 8, unit: 'mg' },
        "Calcium": { amount: 1200, unit: 'mg' },
        "Magnesium": { amount: 320, unit: 'mg' },
        "Potassium": { amount: 2600, unit: 'mg' },
        "Zinc": { amount: 8, unit: 'mg' },
    }
};

const female_pregnant: RdaSet = {
    vitamins: {
        ...female_19_50.vitamins,
        "Vitamin A": { amount: 770, unit: 'mcg' },
        "Vitamin C": { amount: 85, unit: 'mg' },
        "Thiamin (B1)": { amount: 1.4, unit: 'mg' },
        "Riboflavin (B2)": { amount: 1.4, unit: 'mg' },
        "Niacin (B3)": { amount: 18, unit: 'mg' },
        "Vitamin B6": { amount: 1.9, unit: 'mg' },
        "Folate (B9)": { amount: 600, unit: 'mcg' },
        "Vitamin B12": { amount: 2.6, unit: 'mcg' },
    },
    minerals: {
        ...female_19_50.minerals,
        "Iron": { amount: 27, unit: 'mg' },
        "Zinc": { amount: 11, unit: 'mg' },
        "Selenium": { amount: 60, unit: 'mcg' },
    }
};

const female_lactating: RdaSet = {
     vitamins: {
        ...female_19_50.vitamins,
        "Vitamin A": { amount: 1300, unit: 'mcg' },
        "Vitamin C": { amount: 120, unit: 'mg' },
        "Thiamin (B1)": { amount: 1.4, unit: 'mg' },
        "Riboflavin (B2)": { amount: 1.6, unit: 'mg' },
        "Niacin (B3)": { amount: 17, unit: 'mg' },
        "Vitamin B6": { amount: 2.0, unit: 'mg' },
        "Folate (B9)": { amount: 500, unit: 'mcg' },
        "Vitamin B12": { amount: 2.8, unit: 'mcg' },
    },
    minerals: {
        ...female_19_50.minerals,
        "Iron": { amount: 9, unit: 'mg' },
        "Zinc": { amount: 12, unit: 'mg' },
        "Selenium": { amount: 70, unit: 'mcg' },
    }
};

const male_19_50: RdaSet = {
    vitamins: {
        ...RDA_DEFAULTS.vitamins,
    },
    minerals: {
        ...RDA_DEFAULTS.minerals,
    }
};

const male_51_plus: RdaSet = {
    vitamins: {
        ...RDA_DEFAULTS.vitamins,
        "Vitamin B6": { amount: 1.7, unit: 'mg' },
        "Vitamin D": { amount: 20, unit: 'mcg' },
    },
    minerals: {
        ...RDA_DEFAULTS.minerals,
        "Calcium": { amount: 1000, unit: 'mg' }, // Same as 19-50 but increases at 71+
    }
};

export const rdaData: Record<string, RdaSet> = {
    'female_19-50': female_19_50,
    'female_51+': female_51_plus,
    'female_pregnant': female_pregnant,
    'female_lactating': female_lactating,
    'male_19-50': male_19_50,
    'male_51+': male_51_plus,
};