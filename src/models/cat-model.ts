export interface CatModel {
    id: number;
    name: string;
    age: number;
    breed: string;
    nationality: string;
    size: string;
    colors: string[];
    isAdopted: boolean;
    isVaccinated: boolean;
    isSterilized: boolean;
    isHealthy: boolean;
    isCastrated: boolean;
    isDewormed: boolean;
    details: {
        weightKg: number;
        temperament: string;
        energyLevel: string;
        goodWithKids: boolean;
    }
}