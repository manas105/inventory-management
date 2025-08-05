import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import cors from 'cors';
import connectDB from './db/connection.js';
import authRoutes from './routes/auth.js';
import categoryRoutes from './routes/Category.js';
import userRoutes from './routes/user.js';
import requestRoutes from './routes/request.js';
import assetRoutes from './routes/asset.js';
import profileRoutes from './routes/profile.js';
import reportsRoutes from './routes/reports.js';
import assetHistoryRoutes from './routes/assetHistory.js';
import docsRoutes from './routes/docs.js';
import corsOptions from './config/cors.js';

const app = express();

// Apply CORS middleware with our configuration
app.use(cors(corsOptions));

// Handle preflight requests
app.options('*', cors(corsOptions));

// Parse JSON bodies
app.use(express.json());
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/category', categoryRoutes);
app.use('/api/user', userRoutes);
app.use('/api/requests', requestRoutes);
app.use('/api/assets', assetRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/reports', reportsRoutes);
app.use('/api/asset-history', assetHistoryRoutes);
app.use('/api/docs', docsRoutes);

app.listen(process.env.PORT, () => {
  connectDB();
  console.log('Server is running on port http://localhost:3000');
});
