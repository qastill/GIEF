// Server lokal sederhana untuk mencoba situs + /api/ask tanpa Vercel CLI.
// Jalankan dari akar repo:  node scripts/dev-server.mjs   lalu buka http://localhost:3000
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import handler from '../api/ask.js';

const ROOT = process.cwd();
const PORT = Number(process.env.PORT || 3000);
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.pdf': 'application/pdf', '.css': 'text/css', '.svg': 'image/svg+xml' };

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  if (url.pathname === '/api/ask') {
    let body = '';
    for await (const c of req) body += c;
    req.body = body ? JSON.parse(body) : {};
    res.status = c => { res.statusCode = c; return res; };
    res.json = o => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(o)); return res; };
    return handler(req, res);
  }
  let p = decodeURIComponent(url.pathname);
  if (p === '/') p = '/index.html';
  const f = path.join(ROOT, path.normalize(p));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.statusCode = 404; return res.end('404'); }
  res.setHeader('Content-Type', TYPES[path.extname(f)] || 'application/octet-stream');
  fs.createReadStream(f).pipe(res);
}).listen(PORT, () => console.log(`http://localhost:${PORT}`));
