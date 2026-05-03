import type { CatModel } from '../models/cat-model';
import type { DetailsModel } from '../models/details-model';
import * as CatsRepository  from '../repositories/cats-repository';
import * as HttpResponse from '../utils/http-helper';

export const getCatService = async () => {
    const data = await CatsRepository.findAllCats();
    let response = null;

    if (data) {
        response = await HttpResponse.ok(data);
    } else {
        response = await HttpResponse.noContent();
    }
    return response;
}
export const getCatByIdService = async (id: number) => {
    const data = await CatsRepository.findCatById(id);
    let response = null;

    if (data) {
        response = await HttpResponse.ok(data);
    } else {
        response = await HttpResponse.noContent();
    }
    return response;
}

export const createCatService = async (cat: CatModel) => {
    let response = null;
    if (Object.keys(cat).length !== 0) {
        await CatsRepository.insertCat(cat);
        response = await HttpResponse.created(); 
    } else {
        response = await HttpResponse.badRequest();
    }
    return response;
}

export const deleteCatService = async (id: number) => {
    let response = null;
    const isDeleted = await CatsRepository.deleteOneCat(id);
    if (isDeleted) {
        response = await HttpResponse.ok({ message: 'deleted successfully' });
    } else {
        response = await HttpResponse.badRequest();
    }
    return response;
}

export const updateCatService = async (
    id: number, 
    details: DetailsModel) => {
     const data = await CatsRepository.findAndModifyCat(id, details);
     let response = null;

     if (!data || Object.keys(data).length === 0) {
        response = await HttpResponse.badRequest();
     } else {
         response = await HttpResponse.ok(data);
     }
     return response;
}