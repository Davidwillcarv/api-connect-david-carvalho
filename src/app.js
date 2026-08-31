import express from 'express';
import userRoutes from './routes/userRoutes.js';

const app = express();

// Middleware global para interpretar requisições com corpo em JSON
app.use(express.json());
app.use(userRoutes);

// Rota de verificação de saúde da API (Healthcheck)
app.get('/health', (req, res) => {
  return res.status(200).json({ status: 'OK', message: 'API Connect rodando com sucesso!' });
});

export default app;