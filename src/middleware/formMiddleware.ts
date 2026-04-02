import formidable from 'formidable';
import type { File } from 'formidable';
import type { Request, Response, NextFunction } from 'express';

const formMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const contentType = req.headers['content-type'] || '';
  if (!contentType.startsWith('multipart/form-data')) {
    return next(); // No es form-data, pasa al siguiente middleware
  }

  const form = formidable({
    multiples: false,
    maxFileSize: 20 * 1024 * 1024,
    filename: (name, ext, part) => `${part.name}-${Date.now()}${ext}`,
  });

  form.parse(req, (err, fields, files) => {
    if (err) {
      console.error('Form parse error:', err);
      return res
        .status(400)
        .json({ error: 'Error procesando archivo', details: err.message });
    }

    // Normalizar fields (Formidable puede devolver arrays)
    const normalizedFields: Record<string, any> = {};
    for (const key in fields) {
      normalizedFields[key] = Array.isArray(fields[key])
        ? fields[key][0]
        : fields[key];
    }

    // ✅ Convertir price a número si existe
    if (normalizedFields.price) {
      normalizedFields.price = Number(normalizedFields.price);
    }

    req.body = normalizedFields;

    // Normalizar archivo
    const file = files.image;
    if (file) {
      const normalizedFile = Array.isArray(file) ? file[0] : file;
      req.file = normalizedFile as File;
    }

    next();
  });
};

export default formMiddleware;
