import { Router } from 'express';

import {
  courseController,
} from '../../controllers/course.controller';

import {
  authenticate,
} from '../../middlewares/auth.middleware';

const router = Router();

/**
 * Get all courses
 *
 * GET /api/v1/courses
 */
router.get(
  '/',
  courseController.getCourses
);

/**
 * Get single course
 *
 * GET /api/v1/courses/:id
 */
router.get(
  '/:id',
  courseController.getCourse
);

/**
 * Create course
 *
 * POST /api/v1/courses
 */
router.post(
  '/',
  authenticate,
  courseController.createCourse
);

/**
 * Delete course
 *
 * DELETE /api/v1/courses/:id
 */
router.delete(
  '/:id',
  authenticate,
  courseController.deleteCourse
);

/**
 * Enroll student
 *
 * POST /api/v1/courses/:id/enroll
 */
router.post(
  '/:id/enroll',
  authenticate,
  courseController.enrollStudent
);

export default router;