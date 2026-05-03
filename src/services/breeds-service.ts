import * as HttpResponse from '../utils/http-helper';
import * as repository from '../repositories/breeds-repository';

export const getBreedsService = async () => {
    const data = await repository.findAllBreeds();
    const response = HttpResponse.ok(data);
    return response;
}