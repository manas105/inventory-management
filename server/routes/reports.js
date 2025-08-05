import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import { assetSummary, assetUsage, exportAssets } from '../controllers/reportsController.js';

const router = express.Router();

router.use(authMiddleware);

router.get('/assets/summary', assetSummary);
router.get('/assets/usage', assetUsage);
router.get('/assets/export', exportAssets);

export default router;
