import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import { corsOrigins } from './config/env';
import { errorHandler, notFoundHandler } from './middlewares/error-handler';
import apiRouter from './routes';

export const app = express();

app.use(helmet());
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || corsOrigins.includes(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error('Origin not allowed by CORS'));
    },
  }),
);
app.use(express.json());
app.use(morgan('dev'));

app.use(apiRouter);
app.use(notFoundHandler);
app.use(errorHandler);
