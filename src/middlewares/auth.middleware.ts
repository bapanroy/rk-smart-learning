import { Request, Response, NextFunction } from 'express';
import { Role } from '@prisma/client';

export interface AuthRequest extends Request {
  user?: {
    id: string;
    role: Role;
  };
}

export const authenticate = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void => {
  const userId = req.headers['x-user-id'];

  if (!userId || Array.isArray(userId)) {
    res.status(401).json({
      success: false,
      message: 'Unauthorized',
    });

    return;
  }

  req.user = {
    id: userId,
    role: Role.STUDENT,
  };

  next();
};