import { Router } from 'express';
import {
  createCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} from '#controllers';
import { validateBody } from '#middleware';
import { categorySchema } from '#schemas';

const categoryRoutes = Router();

categoryRoutes
  .route('/')
  .get(getCategories)
  .post(validateBody(categorySchema), createCategory);

categoryRoutes
  .route('/:id')
  .get(getCategoryById)
  .put(validateBody(categorySchema), updateCategory)
  .delete(deleteCategory);

export default categoryRoutes;
