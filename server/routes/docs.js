import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const router = express.Router();

// Serve user guide
router.get('/user-guide', (req, res) => {
  res.sendFile(path.resolve(process.cwd(), 'server/docs/user-guide.md'));
});

// Serve API documentation
router.get('/api', (req, res) => {
  res.sendFile(path.resolve(process.cwd(), 'server/docs/api.md'));
});

export default router;
