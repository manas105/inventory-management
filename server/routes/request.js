import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import {
  createRequest,
  getRequests,
  getMyRequests,
  updateRequestStatus,
  assignRequest
} from '../controllers/requestController.js';

const router = express.Router();

// Apply protect middleware to all routes
router.use(authMiddleware);

// Create a new request (for employees)
router.post('/', createRequest);

// Get logged in user's requests (for employees)
router.get('/my-requests', getMyRequests);

// Admin routes
router.use((req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ success: false, message: 'Not authorized as admin' });
  }
});

// Get all requests (for admin)
router.get('/', getRequests);

// Update request status (for admin)
router.put('/:id/status', updateRequestStatus);

// Assign request to admin (for admin)
router.put('/:id/assign', assignRequest);

export default router;
