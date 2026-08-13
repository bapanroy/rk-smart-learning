import { Request, Response } from 'express';
import { courseService } from '../services/course.service';

export class CourseController {
  /**
   * GET /courses
   */
  async getCourses(
    req: Request,
    res: Response
  ) {
    try {
      const courses =
        await courseService.getAllCourses();

      return res.status(200).json({
        success: true,
        data: courses,
      });
    } catch (error: any) {
      console.error(
        'Get Courses Error:',
        error
      );

      return res.status(500).json({
        success: false,
        message:
          error.message ||
          'Failed to fetch courses',
      });
    }
  }

  /**
   * GET /courses/:id
   */
  async getCourse(
    req: Request,
    res: Response
  ) {
    try {
      const id = req.params.id;

if (typeof id !== 'string') {
  return res.status(400).json({
    success: false,
    message: 'Invalid course ID',
  });
}

const course =
  await courseService.getCourseById(id);

      if (!course) {
        return res.status(404).json({
          success: false,
          message: 'Course not found',
        });
      }

      return res.status(200).json({
        success: true,
        data: course,
      });
    } catch (error: any) {
      console.error(
        'Get Course Error:',
        error
      );

      return res.status(500).json({
        success: false,
        message:
          error.message ||
          'Failed to fetch course',
      });
    }
  }

  /**
   * POST /courses
   */
  async createCourse(
    req: Request,
    res: Response
  ) {
    try {
      const {
        title,
        description,
        price,
        instructorId,
      } = req.body;

      if (!title) {
        return res.status(400).json({
          success: false,
          message: 'Title is required',
        });
      }

      if (!instructorId) {
        return res.status(400).json({
          success: false,
          message:
            'Instructor ID is required',
        });
      }

      if (
        price === undefined ||
        price === null
      ) {
        return res.status(400).json({
          success: false,
          message: 'Price is required',
        });
      }

      const course =
        await courseService.createCourse(
          instructorId,
          {
            title,
            description,
            price: Number(price),
          }
        );

      return res.status(201).json({
        success: true,
        message:
          'Course created successfully',
        data: course,
      });
    } catch (error: any) {
      console.error(
        'Create Course Error:',
        error
      );

      return res.status(400).json({
        success: false,
        message:
          error.message ||
          'Failed to create course',
      });
    }
  }

  /**
   * DELETE /courses/:id
   */
  async deleteCourse(
    req: Request,
    res: Response
  ) {
    try {
      const id = req.params.id;

if (typeof id !== 'string') {
  return res.status(400).json({
    success: false,
    message: 'Invalid course ID',
  });
}
      const userId =
        (req as any).user?.id;

      if (!userId) {
        return res.status(401).json({
          success: false,
          message: 'Unauthorized',
        });
      }

      await courseService.deleteCourse(
        id,
        userId
      );

      return res.status(200).json({
        success: true,
        message:
          'Course deleted successfully',
      });
    } catch (error: any) {
      console.error(
        'Delete Course Error:',
        error
      );

      return res.status(400).json({
        success: false,
        message:
          error.message ||
          'Failed to delete course',
      });
    }
  }

  /**
   * POST /courses/:id/enroll
   */
  async enrollStudent(
    req: Request,
    res: Response
  ) {
    try {
      const courseId = req.params.id;

if (typeof courseId !== 'string') {
  return res.status(400).json({
    success: false,
    message: 'Invalid course ID',
  });
}

      const userId =
        (req as any).user?.id;

      if (!userId) {
        return res.status(401).json({
          success: false,
          message: 'Unauthorized',
        });
      }

     const enrollment =
  await courseService.enrollStudent(
    courseId,
    userId
  );

      return res.status(201).json({
        success: true,
        message:
          'Successfully enrolled',
        data: enrollment,
      });
    } catch (error: any) {
      console.error(
        'Enroll Student Error:',
        error
      );

      return res.status(400).json({
        success: false,
        message:
          error.message ||
          'Failed to enroll student',
      });
    }
  }
}

/**
 * Controller instance
 *
 * IMPORTANT:
 * course.routes.ts এই export ব্যবহার করছে।
 */
export const courseController =
  new CourseController();