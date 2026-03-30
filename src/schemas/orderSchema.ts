import { z } from 'zod';

export const orderSchema = z.object({
  userId: z.string().min(1, 'UserId is required'),
  products: z
    .array(
      z.object({
        productId: z.string().min(1, 'ProductId is required'),
        quantity: z.number().int().positive('Quantity must be at least 1'),
      }),
    )
    .min(1, 'At least one product is required'),
});
