import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { env } from './config/env.js';
import { query } from './db/pool.js';
import { errorHandler } from './middlewares/errorHandler.js';
import authRoutes from './routes/authRoutes.js';
import catalogoRoutes from './routes/catalogoRoutes.js';
import reportesRoutes from './routes/reportesRoutes.js';
import metasRoutes from './routes/metasRoutes.js';
import estadisticasRoutes from './routes/estadisticasRoutes.js';
import usuariosRoutes from './routes/usuariosRoutes.js';

export function createApp() {
  const app = express();

  app.set('trust proxy', 1);
  app.use(helmet());
  app.use(
    cors({
      origin: env.FRONTEND_URL,
      credentials: true
    })
  );
  app.use(express.json({ limit: '1mb' }));
  app.use(cookieParser());

  app.get('/api/v1/health', async (_req, res) => {
    try {
      await query('SELECT 1');
      res.json({ status: 'ok', db: 'connected', environment: env.NODE_ENV });
    } catch (err) {
      res.status(503).json({ status: 'error', db: 'disconnected', message: err.message });
    }
  });

  app.use('/api/v1/auth', authRoutes);
  app.use('/api/v1/catalogo', catalogoRoutes);
  app.use('/api/v1/reportes', reportesRoutes);
  app.use('/api/v1/metas', metasRoutes);
  app.use('/api/v1/estadisticas', estadisticasRoutes);
  app.use('/api/v1/usuarios', usuariosRoutes);

  app.use('/api', (_req, res) => {
    res.status(404).json({
      error: {
        code: 'NOT_FOUND',
        message: 'Endpoint no encontrado.'
      }
    });
  });

  app.use(errorHandler);
  return app;
}
