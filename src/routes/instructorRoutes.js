import { Router } from 'express';
import instructorController from '../controllers/instructorController.js';
import authMiddleware from '../middlewares/authMiddleware.js';

const router = Router();
router.get('/', instructorController.getAll);
router.post('/', authMiddleware, instructorController.create);

export default router;