import { Router } from 'express';
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from '#controllers';
import { validateBody } from '#middleware';
import { productSchema } from '#schemas';

const productRoutes = Router();

productRoutes
  .route('/')
  .get(getProducts)
  .post(validateBody(productSchema), createProduct);

productRoutes
  .route('/:id')
  .get(getProductById)
  .put(validateBody(productSchema), updateProduct)
  .delete(deleteProduct);

export default productRoutes;
