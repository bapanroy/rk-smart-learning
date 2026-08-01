// src/utils/catchAsync.ts
import { Request, Response, NextFunction } from 'express';

// Wraps async controller functions to pass errors directly to Express error handling
export const catchAsync = (fn: Function) => {
    return (req: Request, res: Response, next: NextFunction) => {
        fn(req, res, next).catch(next);
    };
};