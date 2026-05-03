import { Router } from 'express';
import courseController from '../controllers/courseController.js';
import authMiddleware from '../middlewares/authMiddleware.js';

const router = Router();
router.get('/', courseController.getAll);
router.post('/', authMiddleware, courseController.create);
router.get('/:id', courseController.getOne);
router.put('/:id', authMiddleware, courseController.update);
router.delete('/:id', authMiddleware, courseController.remove);
router.post('/:id/generate-description', authMiddleware, courseController.generateDescription);
router.get('/:id/description', courseController.getDescription);

export default router;