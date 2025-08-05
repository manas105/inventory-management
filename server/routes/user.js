import express from "express";
import authMiddleware from '../middleware/authMiddleware.js';
import { 
  addUser,
  getUsers,
  updateUser,
  deleteUser
} from "../controllers/userController.js";

const router = express.Router();

// Apply auth middleware to all routes
router.use(authMiddleware);

// Get all users
router.get("/", getUsers);
// Add new user
router.post("/add", addUser);
// Update user
router.put("/:id", updateUser);
// Update user role
router.patch('/:id/role', async (req, res) => {
  try {
    const { role } = req.body;
    if (!role) return res.status(400).json({ success: false, message: 'Role is required' });
    const user = await import('../model/User.js').then(m => m.default.findByIdAndUpdate(req.params.id, { role }, { new: true }));
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.status(200).json({ success: true, message: 'User role updated', user });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Internal server error', error: error.message });
  }
});
// Delete user
router.delete("/:id", deleteUser);

export default router;