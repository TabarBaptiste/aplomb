// Petit serveur local, sans dépendance : node serve.mjs
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { networkInterfaces } from 'node:os';

const root = import.meta.dirname, port = +process.env.PORT || 4173;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.woff2': 'font/woff2', '.txt': 'text/plain' };

createServer(async (q, s) => {
  try {
    const p = decodeURIComponent(new URL(q.url, 'http://x').pathname);
    const f = normalize(join(root, p.endsWith('/') ? p + 'index.html' : p));
    if (!f.startsWith(root + sep)) throw new Error('hors du dossier');
    const body = await readFile(f);
    s.writeHead(200, { 'content-type': types[extname(f)] || 'application/octet-stream', 'cache-control': 'no-cache' }).end(body);
  } catch { s.writeHead(404).end('Introuvable'); }
}).listen(port, () => {
  console.log(`Ordinateur : http://localhost:${port}`);
  for (const n of Object.values(networkInterfaces()).flat()) if (n.family === 'IPv4' && !n.internal) console.log(`Téléphone (même Wi-Fi) : http://${n.address}:${port}`);
});
