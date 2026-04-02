import { v2 as cloudinary } from 'cloudinary';
import type { Request, Response, NextFunction } from 'express';
import fs from 'fs';

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME!,
  api_key: process.env.CLOUD_API_KEY!,
  api_secret: process.env.CLOUD_API_SECRET!,
});

const cloudUploader = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.file) return next();

    const result = await cloudinary.uploader.upload(req.file.filepath, {
      folder: 'users',
    });

    req.body.image = result.secure_url;

    fs.unlink(req.file.filepath, (err) => {
      if (err) console.error('Error borrando archivo:', err);
    });

    next();
  } catch (error) {
    next(error);
  }
};

export default cloudUploader;
