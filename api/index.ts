import 'dotenv/config';
import app from './app';

/**
 * Vercel menjalankan file ini sebagai satu Serverless Function.
 * Rewrite /api/:path* mengirim path asli lewat query `path`, lalu
 * handler ini mengembalikannya menjadi URL Express yang benar.
 */
export default function handler(req: any, res: any) {
  try {
    const requestUrl = new URL(req.url || '/', 'http://localhost');
    const rewrittenPath = requestUrl.searchParams.get('path');

    if (rewrittenPath !== null) {
      requestUrl.searchParams.delete('path');
      const remainingQuery = requestUrl.searchParams.toString();
      const cleanPath = rewrittenPath.replace(/^\/+/, '');

      req.url = `/api/${cleanPath}${remainingQuery ? `?${remainingQuery}` : ''}`;
    }

    return app(req, res);
  } catch (error: any) {
    console.error('Vercel function error:', error);

    if (!res.headersSent) {
      return res.status(500).json({
        error: 'Server API gagal memproses permintaan.',
      });
    }
  }
}

export { app };
