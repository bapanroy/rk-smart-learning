// src/routes/v1/index.ts
import { Router } from 'express';
import uploadRoutes from './upload.routes';
import courseRoutes from './course.routes';
import userRoutes from './user.routes';

const router = Router();

/**
 * API Version 1 Master Router
 * Mount all v1 feature routes here.
 */
router.use('/uploads', uploadRoutes);
router.use('/courses', courseRoutes);
router.use('/users', userRoutes);

export default router;