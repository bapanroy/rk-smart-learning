// src/controllers/upload.controller.ts
import { Request, Response } from 'express';
import { uploadService } from '../services/upload.service';
import { catchAsync } from '../utils/catchAsync';

import { AppError } from '../utils/AppError';


class UploadController {
    public getUploadUrl = catchAsync(async (req: Request, res: Response) => {
        const { fileName, fileType, courseId } = req.body;

        if (!fileName || !fileType || !courseId) {
            // This will be caught by catchAsync and sent to globalErrorHandler
            throw new AppError("Missing required fields: fileName, fileType, courseId", 400);
        }

        const result = await uploadService.generatePresignedUrl(fileName, fileType, courseId);
        
        res.status(200).json({
            success: true,
            data: result
        });
    });
}

export const uploadController = new UploadController();