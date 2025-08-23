import { UserProfile, RdaSet } from '../types';
import { rdaData } from '../data/rdaData';

export const getRDAsForUser = (profile: UserProfile): RdaSet => {
    const { gender, age, lifeStage } = profile;

    if (gender === 'female') {
        if (lifeStage === 'pregnant') return rdaData['female_pregnant'];
        if (lifeStage === 'lactating') return rdaData['female_lactating'];
        
        // Fallback to age-based for 'standard' or undefined lifeStage
        if (age >= 19 && age <= 50) {
            return rdaData['female_19-50'];
        } else if (age > 50) {
            return rdaData['female_51+'];
        }
    } else { // male
        if (age >= 19 && age <= 50) {
            return rdaData['male_19-50'];
        } else if (age > 50) {
            return rdaData['male_51+'];
        }
    }

    return rdaData['male_19-50']; // Default
};