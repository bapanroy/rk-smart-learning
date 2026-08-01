import prisma from '../config/prisma';
import { AppError } from '../utils/AppError';

class CourseService {
    public async createCourse(instructorId: string, title: string, price: number) {
        return await prisma.course.create({
            data: {
                title,
                price,
                instructorId,
            }
        });
    }

    public async getCourseById(courseId: string) {
        const course = await prisma.course.findUnique({
            where: { id: courseId },
            include: {
                instructor: { select: { name: true } },
                lessons: { orderBy: { sequenceOrder: 'asc' } }
            }
        });

        if (!course) throw new AppError('Course not found', 404);
        return course;
    }
}

export const courseService = new CourseService();