import { Router } from 'express';
import studentController from '../controllers/studentController.js';
import authMiddleware from '../middlewares/authMiddleware.js';

const router = Router();
router.get('/', authMiddleware, studentController.getAll);
router.post('/', authMiddleware, studentController.create);
router.get('/:id', authMiddleware, studentController.getOne);
router.put('/:id', authMiddleware, studentController.update);
router.delete('/:id', authMiddleware, studentController.remove);

export default router;