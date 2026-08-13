import prisma from '../config/prisma';

export const courseService = {
  /**
   * Get all courses
   */
  async getAllCourses() {
    return prisma.course.findMany({
      include: {
        instructor: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },

        lessons: {
          orderBy: {
            sequenceOrder: 'asc',
          },
        },
      },

      orderBy: {
        createdAt: 'desc',
      },
    });
  },

  /**
   * Get single course
   */
  async getCourseById(id: string) {
    return prisma.course.findUnique({
      where: {
        id,
      },

      include: {
        instructor: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },

        lessons: {
          orderBy: {
            sequenceOrder: 'asc',
          },
        },

        enrollments: true,
      },
    });
  },

  /**
   * Create course
   */
  async createCourse(
    instructorId: string,
    data: {
      title: string;
      description?: string;
      price: number;
    }
  ) {
    return prisma.course.create({
      data: {
        title: data.title,
        description: data.description,
        price: data.price,
        instructorId,
      },
    });
  },

  /**
   * Delete course
   */
  async deleteCourse(
    id: string,
    instructorId: string
  ) {
    const course = await prisma.course.findFirst({
      where: {
        id,
        instructorId,
      },
    });

    if (!course) {
      throw new Error(
        'Course not found or unauthorized'
      );
    }

    return prisma.course.delete({
      where: {
        id,
      },
    });
  },

  /**
   * Enroll student
   */
  async enrollStudent(
    courseId: string,
    userId: string
  ) {
    const course = await prisma.course.findUnique({
      where: {
        id: courseId,
      },
    });

    if (!course) {
      throw new Error('Course not found');
    }

    // Check existing enrollment
    const existingEnrollment =
      await prisma.enrollment.findUnique({
        where: {
          userId_courseId: {
            userId,
            courseId,
          },
        },
      });

    if (existingEnrollment) {
      throw new Error(
        'Student is already enrolled in this course'
      );
    }

    return prisma.enrollment.create({
      data: {
        courseId,
        userId,
      },
    });
  },
};