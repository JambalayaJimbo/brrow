import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;

// ESM-compatible __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok' });
});

// Serve static files from project ./dist (client build)
app.use(express.static(path.join(__dirname, '..', '..', 'dist')));

// SPA fallback for client-side routing
app.use((req, res, next) => {
  if (req.path.startsWith('/api/')) return next();
  res.sendFile(path.join(__dirname, '..', '..', 'dist', 'index.html'));
});
app.listen(PORT, () => {
  console.log(`Server listening: http://localhost:${PORT}`);
});
