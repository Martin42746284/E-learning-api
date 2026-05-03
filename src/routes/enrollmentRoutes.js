import { Router } from 'express';
import enrollmentController from '../controllers/enrollmentController.js';
import authMiddleware from '../middlewares/authMiddleware.js';

const router = Router();
router.get('/', authMiddleware, enrollmentController.getAll);
router.post('/', authMiddleware, enrollmentController.create);
router.patch('/:id/complete', authMiddleware, enrollmentController.complete);

export default router;