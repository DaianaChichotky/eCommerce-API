import { Router } from 'express';
import swaggerJSDoc, { type Options } from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import { fileURLToPath } from 'url';
import path from 'path';
import packageJson from '../../package.json' with { type: 'json' };

const docsRoutes = Router();

// 🔹 Obtener __dirname en ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const options: Options = {
  definition: {
    openapi: '3.1.0',
    info: {
      title: 'Blog API',
      version: packageJson.version,
    },
  },
  apis: [
    path.join(__dirname, '../controllers/*.ts'),
    path.join(__dirname, '../schemas/*.ts'),
  ],
};

const swaggerSpec = swaggerJSDoc(options);

// JSON raw de OpenAPI
docsRoutes.get('/openapi.json', (req, res) => {
  res.json(swaggerSpec);
});

// Swagger UI interactivo
docsRoutes.use('/', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

export default docsRoutes;
