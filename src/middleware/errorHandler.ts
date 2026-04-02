import { type ErrorRequestHandler } from 'express';
import { appendFile, mkdir } from 'fs/promises';
import { join } from 'path';

const errorHandler: ErrorRequestHandler = async (err, req, res, next) => {
  try {
    // Crear carpeta de logs si no existe
    const logDir = join(process.cwd(), 'log');
    await mkdir(logDir, { recursive: true });

    // Nombre del archivo basado en la fecha
    const now = new Date();
    const dateString = now.toISOString().split('T')[0];
    const logFilePath = join(logDir, `${dateString}-error.log`);

    // Preparar la entrada del log
    const timestamp = now.toISOString();
    const logEntry = `[${timestamp}] ${req.method} ${req.url} 
Status: ${err.status || 500} 
Message: ${err.message} 
Stack: ${err.stack}\n\n`;

    // Guardar en el archivo
    await appendFile(logFilePath, logEntry, 'utf8');

    // 🔹 Mostrar en consola si estamos en desarrollo
    if (process.env.NODE_ENV === 'development') {
      console.error(`\x1b[31m${logEntry}\x1b[0m`);
    }
  } catch (logError: unknown) {
    console.error('Error writing log file:', logError);
  }

  // 🔹 Enviar toda la info del error en la respuesta (para Swagger/Postman)
  res.status(err.status || 500).json({
    message: err.message,
    stack: err.stack,
    status: err.status || 500,
    name: err.name,
    ...(err.cause && { cause: err.cause }),
  });
};

export default errorHandler;
