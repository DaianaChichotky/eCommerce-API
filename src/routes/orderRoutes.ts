import { Router } from 'express';
import {
  createOrder,
  getOrders,
  getOrderById,
  updateOrder,
  deleteOrder,
} from '#controllers';
import { validateBody } from '#middleware';
import { orderSchema } from '#schemas';

const orderRoutes = Router();

orderRoutes
  .route('/')
  .get(getOrders)
  .post(validateBody(orderSchema), createOrder);

orderRoutes
  .route('/:id')
  .get(getOrderById)
  .put(validateBody(orderSchema), updateOrder)
  .delete(deleteOrder);

export default orderRoutes;
