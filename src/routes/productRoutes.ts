import { Router } from 'express';
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from '#controllers';
import { validateBody, cloudUploader, formMiddleware } from '#middleware';
import { productSchema } from '#schemas';

const productRoutes = Router();

productRoutes
  .route('/')
  .get(getProducts)
  .post(
    formMiddleware,
    cloudUploader,
    validateBody(productSchema),
    createProduct,
  );

productRoutes
  .route('/:id')
  .get(getProductById)
  .put(
    formMiddleware,
    cloudUploader,
    validateBody(productSchema),
    updateProduct,
  )
  .delete(deleteProduct);

export default productRoutes;
