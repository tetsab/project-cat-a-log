import { Request, Response } from 'express';
import * as service from '../services/breeds-service';
export const getBreeds = async (req: Request, res: Response) => {
    const response = await service.getBreedsService();
    res.status(response.statusCode).json(response.body);
}