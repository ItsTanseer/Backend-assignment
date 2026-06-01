import express from 'express';
import { createTask, getTasks, getTaskById, updateTask, deleteTask } from '../controllers/taskController.js';
import { authenticateUser } from '../middlewares/authMiddleware.js';

const router = express.Router();
router.use(authenticateUser);

router.route('/').post(createTask).get(getTasks);
router.route('/:id').get(getTaskById).put(updateTask).delete(deleteTask);

export default router;