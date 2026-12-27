import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const isProd = process.env.NODE_ENV === 'production';

async function startServer() {
  // API health endpoint
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  // Serve static assets from public and root assets directories
  app.use(express.static(path.join(__dirname, 'public')));

  // Explicitly serve existing homepage at root before Vite middleware
  app.get('/', (_req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
  });

  const builtBtsHtml = path.join(__dirname, 'bts', 'index.html');

  // Serve prebuilt /bts/assets directly if requested
  app.use('/bts/assets', express.static(path.join(__dirname, 'bts', 'assets')));

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      configFile: path.join(__dirname, 'vite.config.ts'),
      server: { middlewareMode: true },
      appType: 'custom',
    });

    app.get(['/bts', '/bts/'], async (req, res, next) => {
      try {
        const templatePath = path.join(__dirname, 'src', 'bts', 'index.html');
        let template = await fs.promises.readFile(templatePath, 'utf-8');
        template = await vite.transformIndexHtml(req.originalUrl, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (err) {
        vite.ssrFixStacktrace(err);
        next(err);
      }
    });

    app.use(vite.middlewares);
  } else {
    app.get(['/bts', '/bts/'], (_req, res) => {
      res.sendFile(builtBtsHtml);
    });
  }

  // Serve existing static assets from root directory (including prebuilt /bts/* in prod)
  app.use(express.static(__dirname));

  // Fallback for nested /bts/* routes
  app.get('/bts/*', (_req, res) => {
    if (fs.existsSync(builtBtsHtml)) {
      res.sendFile(builtBtsHtml);
    } else {
      res.redirect('/bts');
    }
  });

  // Fallback to main homepage
  app.get('*', (_req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
  });

  app.listen(PORT, HOST, () => {
    console.log(`Hands & Head Food server listening on http://${HOST}:${PORT}`);
  });
}

startServer();
