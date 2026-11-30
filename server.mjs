// Kleiner lokaler Server ohne Abhängigkeiten. Liefert nur die Dateien dieses Ordners aus.
// Start: node outputs/spoferan-konzeptseite/server.mjs   (optional: PORT=5000)
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 4173;
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.mp4': 'video/mp4', '.webm': 'video/webm', '.mov': 'video/quicktime' };
const ALLOWED = new Set(['.html', '.css', '.js', '.svg', '.png', '.mp4', '.webm', '.mov']);

createServer(async (req, res) => {
  let path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  if (path === '/') path = '/index.html';
  const file = normalize(join(ROOT, path));
  if (!file.startsWith(ROOT) || !ALLOWED.has(extname(file))) { res.writeHead(404).end('Nicht gefunden'); return; }
  try {
    const body = await readFile(file);
    const head = { 'Content-Type': TYPES[extname(file)], 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex', 'Accept-Ranges': 'bytes' };
    // Teilabrufe, damit Videos spulen und in Schleife laufen können
    const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
    if (m && (m[1] || m[2])) {
      const size = body.length;
      const start = Math.max(0, m[1] ? Number(m[1]) : size - Number(m[2]));
      const end = Math.min(size - 1, m[1] && m[2] ? Number(m[2]) : size - 1);
      if (start > end) { res.writeHead(416, { 'Content-Range': `bytes */${size}` }).end(); return; }
      res.writeHead(206, { ...head, 'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': end - start + 1 }).end(body.subarray(start, end + 1));
      return;
    }
    res.writeHead(200, { ...head, 'Content-Length': body.length }).end(req.method === 'HEAD' ? undefined : body);
  } catch {
    res.writeHead(404).end('Nicht gefunden');
  }
}).listen(PORT, '127.0.0.1', () => {
  console.log(`SPOFERAN Konzeptseite läuft: http://localhost:${PORT}  (Beenden mit Strg+C)`);
});
