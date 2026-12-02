import express from 'express';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const UPLOADS_DIR = path.resolve(__dirname, 'public', 'uploads');
const DIST_DIR = path.resolve(__dirname, 'dist');
const FIREBASE_CONFIG_PATH = path.resolve(__dirname, 'firebase-applet-config.json');

fs.mkdirSync(UPLOADS_DIR, { recursive: true });

interface FirebaseAppletConfig {
  apiKey?: string;
}

function getFirebaseApiKey(): string {
  try {
    if (fs.existsSync(FIREBASE_CONFIG_PATH)) {
      const raw = fs.readFileSync(FIREBASE_CONFIG_PATH, 'utf-8');
      const parsed = JSON.parse(raw) as FirebaseAppletConfig;
      return parsed.apiKey || '';
    }
  } catch {
    // Ignore config read errors
  }
  return '';
}

const ADMIN_EMAILS = new Set(['eliteholidays94@gmail.com']);

async function verifyAdminBearerToken(authHeader: string | undefined): Promise<{ ok: boolean; email?: string }> {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return { ok: false };
  }
  const idToken = authHeader.slice('Bearer '.length).trim();
  if (!idToken || idToken.length > 4096) {
    return { ok: false };
  }

  const apiKey = getFirebaseApiKey();
  if (!apiKey) {
    return { ok: false };
  }

  try {
    const resp = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      }
    );
    if (!resp.ok) {
      return { ok: false };
    }
    const payload = (await resp.json()) as {
      users?: Array<{ email?: string; emailVerified?: boolean }>;
    };
    const user = payload.users?.[0];
    if (!user || !user.emailVerified || !user.email) {
      return { ok: false };
    }
    if (!ADMIN_EMAILS.has(user.email.toLowerCase())) {
      return { ok: false };
    }
    return { ok: true, email: user.email };
  } catch {
    return { ok: false };
  }
}

const SEO_ROUTES = [
  '/',
  '/about-us',
  '/ayodhya-tour-packages',
  '/varanasi-tour-packages',
  '/prayagraj-tour-packages',
  '/chitrakoot-tour-packages',
  '/lucknow-tour-packages',
  '/india-holiday-packages',
  '/international-tour-packages',
  '/taxi-car-rental',
  '/hotel-booking',
  '/group-tours',
  '/customized-tour-packages',
  '/b2b-travel-partnership',
  '/contact-us',
  '/blog',
  '/privacy-policy',
  '/terms-and-conditions',
  '/cancellation-policy',
];

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '8mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'elite-holidays' });
  });

  // Dynamic XML Sitemap for SEO & Google Search Console
  app.get('/sitemap.xml', (req, res) => {
    const baseUrl =
      process.env.APP_URL && !process.env.APP_URL.includes('MY_APP_URL')
        ? process.env.APP_URL.replace(/\/+$/, '')
        : `${req.protocol}://${req.get('host')}`;
    const today = new Date().toISOString().split('T')[0];

    const urls = SEO_ROUTES.map(
      (route) => `  <url>
    <loc>${baseUrl}${route}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${route === '/' ? 'daily' : 'weekly'}</changefreq>
    <priority>${route === '/' ? '1.0' : '0.8'}</priority>
  </url>`
    ).join('\n');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

    res.header('Content-Type', 'application/xml');
    res.send(xml);
  });

  // Robots.txt
  app.get('/robots.txt', (req, res) => {
    const baseUrl =
      process.env.APP_URL && !process.env.APP_URL.includes('MY_APP_URL')
        ? process.env.APP_URL.replace(/\/+$/, '')
        : `${req.protocol}://${req.get('host')}`;

    res.header('Content-Type', 'text/plain');
    res.send(`User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${baseUrl}/sitemap.xml\n`);
  });

  // Serve uploaded destination images safely
  app.use('/uploads', express.static(UPLOADS_DIR, { maxAge: '7d', index: false }));

  // Admin-authenticated image upload endpoint
  app.post('/api/upload', async (req, res) => {
    const authCheck = await verifyAdminBearerToken(req.headers.authorization);
    if (!authCheck.ok) {
      res.status(401).json({ error: 'Admin authentication required to upload images.' });
      return;
    }

    const { dataUrl } = req.body as { dataUrl?: string };
    if (typeof dataUrl !== 'string') {
      res.status(400).json({ error: 'Invalid image payload.' });
      return;
    }

    const match = /^data:(image\/(jpeg|jpg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl);
    if (!match) {
      res.status(400).json({ error: 'Only JPEG, PNG, and WebP images are supported.' });
      return;
    }

    const mimeSubtype = match[2] === 'jpg' ? 'jpeg' : match[2];
    const ext = mimeSubtype === 'jpeg' ? 'jpg' : mimeSubtype;
    const buffer = Buffer.from(match[3], 'base64');

    if (buffer.byteLength === 0 || buffer.byteLength > 5 * 1024 * 1024) {
      res.status(400).json({ error: 'Image size must be under 5 MB.' });
      return;
    }

    const filename = `${crypto.randomUUID()}.${ext}`;
    const targetPath = path.resolve(UPLOADS_DIR, filename);
    if (!targetPath.startsWith(UPLOADS_DIR + path.sep)) {
      res.status(400).json({ error: 'Invalid target file path.' });
      return;
    }

    fs.writeFileSync(targetPath, buffer);
    res.json({ url: `/uploads/${filename}` });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(DIST_DIR));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(DIST_DIR, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ELITE HOLIDAYS server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
