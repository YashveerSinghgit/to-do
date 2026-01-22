import express from 'express';
import { getAllTasks, createTask, updateTask, deleteTask, getTaskById } from '../controllers/task.js';

const router = express.Router();

router.route('/')
.get(getAllTasks)
.post(createTask)

router.route('/:id')
.get(getTaskById)
.put(updateTask)
.delete(deleteTask)

export default router;