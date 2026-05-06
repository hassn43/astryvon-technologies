import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware
  app.use(express.json());
  app.use(cors());
  app.use(helmet({
    contentSecurityPolicy: false, // Vite needs this disabled for dev
  }));

  // MongoDB setup (optional connection)
  const MONGODB_URI = process.env.MONGODB_URI;
  let db: any = null;

  if (MONGODB_URI) {
    try {
      const client = new MongoClient(MONGODB_URI);
      await client.connect();
      db = client.db('astryvon');
      console.log('Connected to MongoDB');
    } catch (err) {
      console.error('Failed to connect to MongoDB:', err);
    }
  } else {
    console.warn('MONGODB_URI not found in environment. Data will not be persisted.');
  }

  // API Routes
  app.post('/api/inquiry', async (req, res) => {
    const { name, email, business, message } = req.body;
    
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Required fields missing' });
    }

    try {
      if (db) {
        await db.collection('inquiries').insertOne({
          name,
          email,
          business,
          message,
          createdAt: new Date(),
        });
      }
      
      console.log('New inquiry received:', { name, email, business });
      res.status(201).json({ message: 'Inquiry sent successfully' });
    } catch (err) {
      console.error('Inquiry error:', err);
      res.status(500).json({ error: 'Failed to save inquiry' });
    }
  });

  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', db: !!db });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer();
