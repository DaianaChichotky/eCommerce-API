import { Product, Category } from '#models';
import type { Request, Response } from 'express';

/**
 * @openapi
 * /products:
 *   get:
 *     summary: Get all products
 *     tags: [Products]
 *     parameters:
 *       - name: categoryId
 *         in: query
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of products
 */
export const getProducts = async (req: Request, res: Response) => {
  const filter: any = {};
  if (req.query.categoryId) filter.categoryId = req.query.categoryId;
  const products = await Product.find(filter);
  res.json(products);
};

/**
 * @openapi
 * /products:
 *   post:
 *     summary: Create a product
 *     tags: [Products]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - description
 *               - price
 *               - categoryId
 *               - image
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               categoryId:
 *                 type: string
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Created product
 */

export const createProduct = async (req: Request, res: Response) => {
  console.log('Final req.body in controller:', req.body);
  const { name, description, price, categoryId, image } = req.body;
  const category = await Category.findById(categoryId);
  if (!category)
    return res.status(400).json({ error: 'Category does not exist' });
  const product = await Product.create({
    name,
    description,
    price,
    categoryId,
    image,
  });
  res.status(201).json(product);
};

/**
 * @openapi
 * /products/{id}:
 *   get:
 *     summary: Get product by ID
 *     tags: [Products]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Product object }
 *       404: { description: Product not found }
 */
export const getProductById = async (req: Request, res: Response) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
};

/**
 * @openapi
 * /products/{id}:
 *   put:
 *     summary: Update a product
 *     tags: [Products]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               categoryId:
 *                 type: string
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Updated product
 *       404:
 *         description: Product not found
 */

export const updateProduct = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, description, price, categoryId, image } = req.body;

  const category = await Category.findById(categoryId);
  if (!category)
    return res.status(400).json({ error: 'Category does not exist' });

  const updateData: any = {
    name,
    description,
    price,
    categoryId,
  };

  if (image) {
    updateData.image = image; // ✅ only update if new image uploaded
  }

  const product = await Product.findByIdAndUpdate(id, updateData, {
    new: true,
  });

  if (!product) return res.status(404).json({ error: 'Product not found' });

  res.json(product);
};

/**
 * @openapi
 * /products/{id}:
 *   delete:
 *     summary: Delete a product
 *     tags: [Products]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Product deleted }
 *       404: { description: Product not found }
 */
export const deleteProduct = async (req: Request, res: Response) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json({ message: 'Product deleted' });
};
