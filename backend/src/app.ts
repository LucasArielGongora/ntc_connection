import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import routes from './routes';
import { errorHandler } from './middleware/errorHandler';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// CORS configurado
app.use(cors({
  origin: [
    process.env.WEB_DASHBOARD_URL || 'http://localhost:3000',
    process.env.MOBILE_APP_URL || 'exp://localhost:19000',
  ],
  credentials: true,
}));

app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ success: true, message: 'API funcionando', timestamp: new Date().toISOString() });
});

// API Routes
app.use('/api', routes);

// Error handler (siempre al final)
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
  console.log(`API disponible en: http://localhost:${PORT}/api`);
});
