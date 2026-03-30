import type { RequestHandler } from 'express';
import type { ZodSchema } from 'zod';
import { z } from 'zod/v4';

const validateBody =
  (schema: ZodSchema): RequestHandler =>
  (req, res, next) => {
    if (!req.body) {
      return next(
        Object.assign(new Error('Request body is missing'), {
          status: 400,
        }),
      );
    }

    const result = schema.safeParse(req.body);

    if (!result.success) {
      return next(
        Object.assign(new Error(z.prettifyError(result.error)), {
          status: 400,
        }),
      );
    }

    req.body = result.data;
    next();
  };

export default validateBody;
