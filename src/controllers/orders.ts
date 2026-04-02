import { Order, Product, User } from '#models';
import type { Request, Response } from 'express';

/**
 * @openapi
 * /orders:
 *   get:
 *     summary: Get all orders
 *     tags: [Orders]
 *     responses:
 *       200: { description: List of orders }
 */
export const getOrders = async (req: Request, res: Response) => {
  const orders = await Order.find();
  res.json(orders);
};

/**
 * @openapi
 * /orders:
 *   post:
 *     summary: Create an order
 *     tags: [Orders]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [userId, products]
 *             properties:
 *               userId: { type: string }
 *               products:
 *                 type: array
 *                 items:
 *                   type: object
 *                   required: [productId, quantity]
 *                   properties:
 *                     productId: { type: string }
 *                     quantity: { type: number }
 *     responses:
 *       201: { description: Created order }
 */
export const createOrder = async (req: Request, res: Response) => {
  const { userId, products } = req.body;

  // 1️⃣ Validar usuario
  const user = await User.findById(userId);
  if (!user) {
    return res.status(400).json({ error: 'User does not exist' });
  }

  let total = 0;
  const enrichedProducts = [];

  // 2️⃣ Recorrer productos y enriquecerlos
  for (const item of products) {
    const product = await Product.findById(item.productId);

    if (!product) {
      return res.status(400).json({
        error: `Product not found: ${item.productId}`,
      });
    }

    const productData = {
      productId: product._id,
      name: product.name,
      description: product.description,
      price: product.price,
      quantity: item.quantity,
    };

    total += product.price * item.quantity;

    enrichedProducts.push(productData);
  }

  // 3️⃣ Crear orden
  const order = await Order.create({
    userId,
    products: enrichedProducts,
    total,
  });

  res.status(201).json(order);
};

/**
 * @openapi
 * /orders/{id}:
 *   get:
 *     summary: Get order by ID
 *     tags: [Orders]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Order object }
 *       404: { description: Order not found }
 */
export const getOrderById = async (req: Request, res: Response) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.json(order);
};

/**
 * @openapi
 * /orders/{id}:
 *   put:
 *     summary: Update an order
 *     tags: [Orders]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [userId, products]
 *             properties:
 *               userId: { type: string }
 *               products:
 *                 type: array
 *                 items:
 *                   type: object
 *                   required: [productId, quantity]
 *                   properties:
 *                     productId: { type: string }
 *                     quantity: { type: number }
 *     responses:
 *       200: { description: Updated order }
 *       404: { description: Order not found }
 */
export const updateOrder = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { userId, products } = req.body;

  // 1️⃣ Validar usuario
  const user = await User.findById(userId);
  if (!user) {
    return res.status(400).json({ error: 'User does not exist' });
  }

  let total = 0;
  const enrichedProducts = [];

  // 2️⃣ Recalcular productos
  for (const item of products) {
    const product = await Product.findById(item.productId);

    if (!product) {
      return res.status(400).json({
        error: `Product not found: ${item.productId}`,
      });
    }

    const productData = {
      productId: product._id,
      name: product.name,
      description: product.description,
      price: product.price,
      quantity: item.quantity,
    };

    total += product.price * item.quantity;

    enrichedProducts.push(productData);
  }

  // 3️⃣ Actualizar orden
  const order = await Order.findByIdAndUpdate(
    id,
    {
      userId,
      products: enrichedProducts,
      total,
    },
    { new: true },
  );

  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }

  res.json(order);
};

/**
 * @openapi
 * /orders/{id}:
 *   delete:
 *     summary: Delete an order
 *     tags: [Orders]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Order deleted }
 *       404: { description: Order not found }
 */
export const deleteOrder = async (req: Request, res: Response) => {
  const order = await Order.findByIdAndDelete(req.params.id);
  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.json({ message: 'Order deleted' });
};
