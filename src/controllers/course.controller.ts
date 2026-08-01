import { Request, Response } from 'express';
import { courseService } from '../services/course.service';
import { catchAsync } from '../utils/catchAsync';

class CourseController {
    
    // POST /api/v1/courses
    public createCourse = catchAsync(async (req: Request, res: Response) => {
        const { title, price } = req.body;
        // req.user is guaranteed to exist here because of our route middleware
        const instructorId = req.user!.id; 

        const course = await courseService.createCourse(instructorId, title, price);

        res.status(201).json({
            success: true,
            data: course
        });
    });

    // GET /api/v1/courses/:id
    public getCourse = catchAsync(async (req: Request, res: Response) => {
        const courseId = req.params.id;
        
        const course = await courseService.getCourseById(courseId);

        res.status(200).json({
            success: true,
            data: course
        });
    });
}

export const courseController = new CourseController();