
import { Request, Response } from 'express';
import * as service from '../services/cats-service';
import { noContent } from '../utils/http-helper';
import type { DetailsModel } from '../models/details-model';


export const getCats = async (req: Request, res: Response) => {
    const httpResponse = await service.getCatService();
    res.status(httpResponse.statusCode).json(httpResponse.body);
}

export const getCatById = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const httpResponse = await service.getCatByIdService(id);
    res.status(httpResponse.statusCode).json(httpResponse.body);
}

export const postCat = async(req: Request, res: Response) => {
    const bodyValues = req.body;
    const httpResponse = await service.createCatService(bodyValues);
    if (httpResponse) {
        res.status(httpResponse.statusCode).json(httpResponse.body);
    } else {
        const response = await noContent();
        res.status(response.statusCode).json(response.body);
    }
}

export const deleteCat = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const httpResponse = await service.deleteCatService(id);
    res.status(httpResponse.statusCode).json(httpResponse.body);
}


export const updateCat = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const bodyValues: DetailsModel = req.body;
    const httpResponse = await service.updateCatService(id, bodyValues);
    res.status(httpResponse.statusCode).json(httpResponse.body);
}