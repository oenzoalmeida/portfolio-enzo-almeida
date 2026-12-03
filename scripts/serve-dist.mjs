import http from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';

const root = resolve('dist');
const port = Number(process.env.PORT || 8000);
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.json': 'application/json; charset=utf-8'
};

const securityHeaders = {
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Content-Security-Policy':
    "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'"
};

const server = http
  .createServer((req, res) => {
    const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
    let filePath = join(root, urlPath);
    if (!filePath.startsWith(root)) {
      res.writeHead(403, securityHeaders);
      res.end('Forbidden');
      return;
    }
    if (existsSync(filePath) && statSync(filePath).isDirectory()) {
      filePath = join(filePath, 'index.html');
    }
    if (!existsSync(filePath)) {
      const notFoundPath = join(root, '404.html');
      if (existsSync(notFoundPath)) {
        res.writeHead(404, { ...securityHeaders, 'Content-Type': 'text/html; charset=utf-8' });
        res.end(readFileSync(notFoundPath));
        return;
      }
      res.writeHead(404, securityHeaders);
      res.end('Not found');
      return;
    }
    res.writeHead(200, {
      ...securityHeaders,
      'Content-Type': mime[extname(filePath)] || 'application/octet-stream'
    });
    res.end(readFileSync(filePath));
  })
  .listen(port, '127.0.0.1');

// O Firefox reusa conexoes keep-alive: se o servidor as encerra enquanto o navegador as reusa
// (timeout padrao de 5 s), uma requisicao fica presa e o evento "load" nunca chega no CI.
// Mantem as conexoes ociosas abertas por mais tempo que qualquer pausa entre testes.
server.keepAliveTimeout = 120000;
server.headersTimeout = 125000;
