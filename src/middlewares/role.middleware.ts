// src/middlewares/role.middleware.ts
import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/AppError';
import { Role } from '@prisma/client';

/**
 * Middleware to restrict access to specific roles.
 * Must be used AFTER the `authenticate` middleware.
 * 
 * @param roles - Array of allowed roles (e.g., 'ADMIN', 'INSTRUCTOR')
 */
export const restrictTo = (...roles: Role[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        
        // 1. Defensive Check: Ensure the user is actually attached to the request
        if (!req.user) {
            return next(new AppError('Authentication required to verify permissions.', 401));
        }

        // 2. Role Check: If the user's role is not in the allowed roles array, reject them
        if (!roles.includes(req.user.role)) {
            return next(new AppError('You do not have permission to perform this action.', 403));
        }

        // 3. Success: User has the correct role, proceed to the controller
        next();
    };
};