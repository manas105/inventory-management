import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import {
  getAssets,
  getUserAssets,
  updateAsset,
  deleteAsset,
  createAsset
} from '../controllers/assetController.js';

const router = express.Router();

router.use(authMiddleware);

// Create a new asset
router.post('/', authMiddleware, createAsset);

// Get all assets (admin)
router.get('/', getAssets);

// Get assets assigned to a user
router.get('/my-assets', getUserAssets);

// Update asset by ID
router.put('/:id', authMiddleware, updateAsset);

// Delete asset by ID
router.delete('/:id', authMiddleware, deleteAsset);

export default router;
