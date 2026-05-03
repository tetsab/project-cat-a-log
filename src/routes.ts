import { Router } from 'express';
import * as CatsController from './controllers/cats-controller';
import * as BreedsController from './controllers/breeds-controller';
const router = Router();

router.get('/cats', CatsController.getCats);
router.post('/cats' , CatsController.postCat);
router.delete('/cats/:id', CatsController.deleteCat);
router.patch('/cats/:id', CatsController.updateCat);
router.get('/cats/:id', CatsController.getCatById);

router.get('/breeds', BreedsController.getBreeds);
export default router;
