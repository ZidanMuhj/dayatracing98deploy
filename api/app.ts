import express from 'express';
import { ensureDbInit } from './state';
import { hasDbConfig, supabase } from '../src/db/index';
import authRouter from './routes/auth';
import productsRouter from './routes/products';
import ordersRouter from './routes/orders';

const app = express();

app.disable('x-powered-by');

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader(
    'Access-Control-Allow-Methods',
    'GET, POST, PUT, PATCH, DELETE, OPTIONS'
  );
  res.setHeader(
    'Access-Control-Allow-Headers',
    'Content-Type, Authorization'
  );

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  next();
});

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

// Menjalankan inisialisasi data lama untuk route produk dan pesanan.
app.use(async (_req, _res, next) => {
  try {
    await ensureDbInit();
  } catch (error) {
    console.error('Database initialization error:', error);
  }

  next();
});

app.get('/api/health', async (_req, res) => {
  if (!hasDbConfig || !supabase) {
    return res.status(503).json({
      ok: false,
      databaseConfigured: false,
      databaseConnected: false,
      environment: process.env.VERCEL ? 'vercel' : 'local',
      error:
        'Environment variable Supabase belum lengkap. Isi SUPABASE_URL dan SUPABASE_SECRET_KEY di Vercel.',
    });
  }

  const { error } = await supabase.from('users').select('id').limit(1);

  if (error) {
    console.error('Supabase health-check error:', error);
    return res.status(503).json({
      ok: false,
      databaseConfigured: true,
      databaseConnected: false,
      environment: process.env.VERCEL ? 'vercel' : 'local',
      error: 'Supabase terkonfigurasi, tetapi tabel users tidak dapat diakses.',
    });
  }

  return res.json({
    ok: true,
    databaseConfigured: true,
    databaseConnected: true,
    environment: process.env.VERCEL ? 'vercel' : 'local',
  });
});

app.use('/api/auth', authRouter);
app.use('/api/products', productsRouter);
app.use('/api/orders', ordersRouter);

app.use('/api', (req, res) => {
  return res.status(404).json({
    error: `API endpoint ${req.method} ${req.originalUrl} tidak ditemukan.`,
  });
});

app.use((error: any, _req: any, res: any, _next: any) => {
  console.error('Unhandled API error:', error);

  if (res.headersSent) return;

  return res.status(500).json({
    error: 'Terjadi kesalahan pada server.',
  });
});

export { app, ensureDbInit };
export default app;
