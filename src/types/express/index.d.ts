import type { File } from 'formidable';

declare global {
  namespace Express {
    interface Request {
      file?: File;
    }
  }
}
export {};
