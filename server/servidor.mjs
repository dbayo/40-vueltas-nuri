// Servidor mínimo para Fly: sirve la web estática de dist/ detrás de la puerta de acceso.
// Sin dependencias: solo node:http y node:fs.
import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { decidir } from './acceso.mjs';

const RAIZ = fileURLToPath(new URL('../dist/', import.meta.url));
const PUERTO = Number(process.env.PORT) || 8080;
const CLAVE = process.env.CLAVE_ACCESO ?? '';

if (!CLAVE || CLAVE.length < 16) {
  console.warn('CLAVE_ACCESO no está definida o es corta: la web responderá 404 a todo.');
}

const TIPOS = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.mp3': 'audio/mpeg',
  '.m4a': 'audio/mp4',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
};

const COMUNES = {
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff',
  'Strict-Transport-Security': 'max-age=31536000',
};

function noEncontrado(res) {
  res.writeHead(404, { ...COMUNES, 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end('Not found');
}

/** Ruta del fichero dentro de dist/, o null si intenta salirse. */
function fichero(ruta) {
  let limpia;
  try {
    limpia = decodeURIComponent(ruta);
  } catch {
    return null;
  }
  if (limpia.includes('\0')) return null;
  if (limpia.endsWith('/')) limpia += 'index.html';
  const completa = normalize(join(RAIZ, limpia));
  return completa.startsWith(RAIZ) || completa + sep === RAIZ ? completa : null;
}

const servidor = createServer(async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') return noEncontrado(res);

  const url = new URL(req.url ?? '/', 'http://local');
  const decision = decidir(
    { ruta: url.pathname, query: url.search.slice(1), cookie: req.headers.cookie ?? '' },
    CLAVE,
  );

  if (decision.tipo === 'salud') {
    res.writeHead(204, { ...COMUNES, 'Cache-Control': 'no-store' });
    return res.end();
  }
  if (decision.tipo === 'entrar') {
    res.writeHead(302, { ...COMUNES, Location: decision.destino, 'Set-Cookie': decision.cookie, 'Cache-Control': 'no-store' });
    return res.end();
  }
  if (decision.tipo !== 'servir') return noEncontrado(res);

  const ruta = fichero(url.pathname);
  if (!ruta) return noEncontrado(res);
  let info;
  try {
    info = await stat(ruta);
  } catch {
    return noEncontrado(res);
  }
  if (!info.isFile()) return noEncontrado(res);

  const inmutable = url.pathname.startsWith('/_astro/');
  res.writeHead(200, {
    ...COMUNES,
    'Content-Type': TIPOS[extname(ruta).toLowerCase()] ?? 'application/octet-stream',
    'Content-Length': info.size,
    // Privado: ningún proxy intermedio debe guardar copias.
    'Cache-Control': inmutable ? 'private, max-age=31536000, immutable' : 'private, no-cache',
  });
  if (req.method === 'HEAD') return res.end();
  createReadStream(ruta).pipe(res);
});

servidor.listen(PUERTO, '0.0.0.0', () => console.log(`Escuchando en :${PUERTO}`));
