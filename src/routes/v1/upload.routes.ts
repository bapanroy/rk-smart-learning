// src/routes/v1/upload.routes.ts
import { Router } from 'express';
import { uploadController } from '../../controllers/upload.controller';

const router = Router();

// Notice we do NOT include '/api/v1/uploads' here. Just the specific action.
router.post('/generate-url', uploadController.getUploadUrl);

export default router;