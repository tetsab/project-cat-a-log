import { CatModel } from '../models/cat-model';
import { DetailsModel } from '../models/details-model';
import fs from 'fs/promises';

const data = fs.readFile('./src/data/cats.json', 'utf-8');
let cats: CatModel[] = [];

const loadCats = async () => {
  if (cats.length === 0) {
    const data = await fs.readFile('./src/data/cats.json', 'utf-8');
    cats = JSON.parse(data);
  }
};

export const findAllCats = async (): Promise<CatModel[]> => {
  await loadCats();
  return cats;
}

export const findCatById = async (id: number): Promise<CatModel | undefined> => {
  await loadCats();
  return cats.find(cat => cat.id === id);
}

export const insertCat = async (cat: CatModel) => {
  await loadCats();
  cats.push(cat);
}

export const deleteOneCat = async (id: number) => {
  await loadCats();
  const index = cats.findIndex(c => c.id === id);

  if (index !== -1) {
    cats.splice(index, 1);
    return true;
  }
  return false;
}

export const findAndModifyCat = async (
  id: number,
  details: DetailsModel
): Promise<CatModel | undefined> => {
  await loadCats();
  const catIndex = cats.findIndex(c => c.id === id);

  if (catIndex === -1) return undefined;

  cats[catIndex].details = details;
  return cats[catIndex];
}