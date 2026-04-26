import cors from 'cors';
import express from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import morgan from 'morgan';
import contactRouter from './routes/contact.js';

const app = express();

const allowedOrigins = (process.env.ALLOWED_ORIGINS ||
  'http://localhost:5173,http://127.0.0.1:5173').split(',').map((origin) => origin.trim());

app.use(helmet());
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error('Origin not allowed by CORS.'));
    },
  }),
);
app.use(express.json({ limit: '10kb' }));
app.use(morgan('dev'));

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 8,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: 'Too many contact requests from this IP. Try again later.',
  },
});

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/contact', contactLimiter, contactRouter);

app.use((err, _req, res, _next) => {
  console.error(err);

  const isCorsError = err instanceof Error && err.message === 'Origin not allowed by CORS.';
  res.status(isCorsError ? 403 : 500).json({
    message: isCorsError ? err.message : 'Internal server error.',
  });
});

export default app;
