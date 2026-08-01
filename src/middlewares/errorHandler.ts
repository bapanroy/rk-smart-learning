// src/middlewares/errorHandler.ts
import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/AppError';

export const globalErrorHandler = (
    err: Error | AppError,
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    // Default values if the error is not an instance of our AppError
    let statusCode = 500;
    let message = 'Internal Server Error';

    if (err instanceof AppError) {
        statusCode = err.statusCode;
        message = err.message;
    } else {
        // Log unexpected bugs heavily in production (e.g., using Winston or CloudWatch)
        console.error('🚨 UNEXPECTED ERROR 🚨', err);
    }

    // Standardized JSON response format
    res.status(statusCode).json({
        success: false,
        status: statusCode,
        message: message,
        // Only show the stack trace in development mode for security
        stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
    });
};