import User from '../models/User.js';
import { asyncHandler } from '../middlewares/errorMiddleware.js';

export const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find({}).select('-password');
  res.json(users);
});

export const updateUserRole = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) { res.status(404); throw new Error('User not found'); }
  user.role = req.body.role || user.role;
  await user.save();
  res.json({ message: 'User role updated', user: { _id: user._id, role: user.role } });
});

export const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) { res.status(404); throw new Error('User not found'); }
  await user.deleteOne();
  res.json({ message: 'User deleted successfully' });
});