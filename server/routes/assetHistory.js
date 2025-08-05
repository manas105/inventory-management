import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import { getAssetHistory } from '../controllers/assetHistoryController.js';

const router = express.Router();

router.use(authMiddleware);
router.get('/:id', getAssetHistory);

export default router;
