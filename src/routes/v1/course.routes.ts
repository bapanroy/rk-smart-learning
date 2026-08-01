import { Router } from 'express';
import { courseController } from '../../controllers/course.controller';
import { authenticate } from '../../middlewares/auth.middleware';
import { restrictTo } from '../../middlewares/role.middleware';

const router = Router();

// ==========================================
// PUBLIC ROUTES
// ==========================================
router.get('/:id', courseController.getCourse);

// ==========================================
// PROTECTED ROUTES
// ==========================================

// Apply authentication to all routes below this line
router.use(authenticate);

// Instructors and Admins can create courses
router.post(
    '/', 
    restrictTo('INSTRUCTOR', 'ADMIN'), 
    courseController.createCourse
);

// ONLY Admins can delete a course completely
router.delete(
    '/:id', 
    restrictTo('ADMIN'), 
    courseController.deleteCourse
);

// ONLY Students can enroll (Instructors shouldn't buy their own courses)
router.post(
    '/:id/enroll', 
    restrictTo('STUDENT'), 
    courseController.enrollStudent
);

export default router;