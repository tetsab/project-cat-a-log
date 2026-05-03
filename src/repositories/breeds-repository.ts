import type { BreedModel } from "../models/breed-model";
import fs from 'fs/promises';

export const findAllBreeds = async (): Promise<BreedModel[]> => {
    const data = await fs.readFile('./src/data/breeds.json', 'utf-8');
    const breeds: BreedModel[] = JSON.parse(data);
    return breeds;
}