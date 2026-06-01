import Task from '../models/Task.js';
import { asyncHandler } from '../middlewares/errorMiddleware.js';

export const createTask = asyncHandler(async (req, res) => {
  const task = await Task.create({ ...req.body, createdBy: req.user._id });
  res.status(201).json(task);
});

export const getTasks = asyncHandler(async (req, res) => {
  const query = req.user.role === 'admin' ? {} : { createdBy: req.user._id };
  const tasks = await Task.find(query).populate('createdBy', 'name email');
  res.json(tasks);
});

export const getTaskById = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) { res.status(404); throw new Error('Task not found'); }
  if (req.user.role !== 'admin' && task.createdBy.toString() !== req.user._id.toString()) {
    res.status(403); throw new Error('Not authorized to access this task');
  }
  res.json(task);
});

export const updateTask = asyncHandler(async (req, res) => {
  let task = await Task.findById(req.params.id);
  if (!task) { res.status(404); throw new Error('Task not found'); }
  if (req.user.role !== 'admin' && task.createdBy.toString() !== req.user._id.toString()) {
    res.status(403); throw new Error('Not authorized');
  }
  task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(task);
});

export const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) { res.status(404); throw new Error('Task not found'); }
  if (req.user.role !== 'admin' && task.createdBy.toString() !== req.user._id.toString()) {
    res.status(403); throw new Error('Not authorized');
  }
  await task.deleteOne();
  res.json({ message: 'Task removed' });
});