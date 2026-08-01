// src/app.ts
import express, { Application } from 'express';
import cors from 'cors';
import v1Routes from './routes/v1'; // Imports the index.ts from the v1 folder
import { globalErrorHandler } from './middlewares/errorHandler';
import { AppError } from './utils/AppError';

const app: Application = express();

app.use(cors());
app.use(express.json());

// 1. Mount API Versions
// The industry standard is to mount the master version router like this:
app.use('/api/v1', v1Routes);

// When v2 is ready, you simply add:
// import v2Routes from './routes/v2';
// app.use('/api/v2', v2Routes);

// 2. Handle 404
app.all('/{*any}', (req, res, next) => {
    next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

// 3. Global Error Handler
app.use(globalErrorHandler);

export default app;