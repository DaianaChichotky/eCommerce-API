import express from 'express';
import cors from 'cors';
import { json } from 'express';
import '#db';
import {
  userRoutes,
  productRoutes,
  categoryRoutes,
  orderRoutes,
  docsRoutes,
} from '#routes';
import { errorHandler, notFoundHandler } from '#middleware';

const app = express();
const port = process.env.PORT || '3000';

// middleware
app.use(cors()); // habilita CORS
app.use(express.json()); // <--- parsea JSON del body

app.use('/users', userRoutes);
app.use('/products', productRoutes);
app.use('/categories', categoryRoutes);
app.use('/orders', orderRoutes);
app.use('/docs', docsRoutes);
app.use('*splat', notFoundHandler);

app.use(errorHandler);

app.listen(port, () => {
  console.log(
    `\x1b[35mExample app listening at http://localhost:${port}\x1b[0m`,
  );
  console.log(
    `\x1b[36mOpenAPI JSON served at  http://localhost:${port}/docs/openapi.json\x1b[0m`,
  );
  console.log(
    `\x1b[33mSwagger UI served at http://localhost:${port}/docs\x1b[0m`,
  );
});
