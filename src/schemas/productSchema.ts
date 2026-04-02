import { z } from 'zod';

export const productSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  description: z.string().optional(),
  price: z.preprocess(
    (val) => Number(val),
    z.number().positive('Price must be greater than 0'),
  ),
  categoryId: z.string().min(1, 'CategoryId is required'),
  image: z.string().optional(), // URL de Cloudinary
});
