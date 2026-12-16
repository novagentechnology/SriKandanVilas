/**
 * Cross-Platform Zero-Dependency Web POS Server (Windows, macOS, Linux)
 *
 * Usage:
 *   node pos-server.mjs            # Localhost only (http://127.0.0.1:8080/admin.html)
 *   node pos-server.mjs --lan      # Also reachable by iPad/Android tablets on shop Wi-Fi
 *   node pos-server.mjs --port=8080
 */

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const portArg = (args.find((a) => a.startsWith('--port=')) || '').split('=')[1];
const PORT = Number(portArg || process.env.PORT || 8080);
const LAN_MODE = args.includes('--lan');
const HOST = LAN_MODE ? '0.0.0.0' : '127.0.0.1';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  const rel = urlPath === '/' ? 'admin.html' : decodeURIComponent(urlPath.replace(/^\/+/, ''));
  const filePath = path.resolve(__dirname, rel);

  if (!filePath.startsWith(__dirname) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, {
    'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
    'Cache-Control': ext === '.html' || rel === 'sw.js' ? 'no-store' : 'public, max-age=300',
    'X-Robots-Tag': 'noindex, nofollow'
  });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, HOST, () => {
  console.log(`\nSri Kandan Villas Cross-Platform POS running at:`);
  console.log(`  Local: http://127.0.0.1:${PORT}/admin.html`);
  if (LAN_MODE) {
    const nets = os.networkInterfaces();
    for (const iface of Object.values(nets)) {
      for (const addr of iface || []) {
        if (addr.family === 'IPv4' && !addr.internal) {
          console.log(`  Tablet / LAN: http://${addr.address}:${PORT}/admin.html`);
        }
      }
    }
  }
  console.log('\nPress Ctrl+C to stop.\n');
});
