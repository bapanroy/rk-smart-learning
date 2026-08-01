// src/routes/v1/upload.routes.ts
import { Router } from 'express';


const router = Router();

// Notice we do NOT include '/api/v1/uploads' here. Just the specific action.
router.post('/generate-url', (req, res) => {});

export default router;