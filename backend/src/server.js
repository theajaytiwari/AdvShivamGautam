import express from 'express';
import cors from 'cors';
import { config } from './config/index.js';
import consultationRoutes from './routes/consultationRoutes.js';

const app = express();

// Middlewares
app.use(cors({
  origin: [config.clientUrl, 'http://localhost:5173', 'http://localhost:3000'],
  credentials: true
}));
app.use(express.json());

// API Health Check
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'online',
    chamber: 'Advocate Shivam Gautam - Supreme Court of India',
    timestamp: new Date().toISOString()
  });
});

// Routes
app.use('/api/consultations', consultationRoutes);

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'API Route not found' });
});

// Start Server
app.listen(config.port, () => {
  console.log(`Chamber API Server running on port ${config.port} (${config.nodeEnv})`);
});
