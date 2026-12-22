import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = __dirname;
const STYLES_PATH = path.join(ROOT_DIR, 'assets', 'css', 'colors.css');
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '127.0.0.1';

const BLOCKED_FILES = new Set([
  'server.js',
  'package.json',
  'package-lock.json',
  'README.md',
]);

const ALLOWED_SCHEMES = new Set([
  'tonal-spot',
  'expressive',
  'vibrant',
  'fidelity',
  'content',
  'neutral',
  'monochrome',
]);

const ALLOWED_THEME_ROLES = [
  'primary',
  'on-primary',
  'primary-container',
  'on-primary-container',
  'secondary',
  'on-secondary',
  'secondary-container',
  'on-secondary-container',
  'tertiary',
  'on-tertiary',
  'tertiary-container',
  'on-tertiary-container',
  'error',
  'on-error',
  'error-container',
  'on-error-container',
  'background',
  'on-background',
  'surface',
  'surface-dim',
  'surface-bright',
  'surface-container-lowest',
  'surface-container-low',
  'surface-container',
  'surface-container-high',
  'surface-container-highest',
  'on-surface',
  'on-surface-variant',
  'outline',
  'outline-variant',
  'inverse-surface',
  'inverse-on-surface',
  'inverse-primary',
];

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
};

/**
 * Resolve a URL pathname safely inside ROOT_DIR while blocking dotfiles and server files.
 */
function resolveSafePath(urlPathname) {
  const decoded = decodeURIComponent(urlPathname);
  const relative = decoded === '/' ? 'index.html' : decoded.replace(/^\/+/, '');
  const resolved = path.resolve(ROOT_DIR, relative);

  if (resolved !== ROOT_DIR && !resolved.startsWith(ROOT_DIR + path.sep)) {
    return null;
  }

  const relFromRoot = path.relative(ROOT_DIR, resolved);
  const segments = relFromRoot.split(path.sep);

  if (
    segments.some((seg) => seg.startsWith('.')) ||
    segments[0] === 'node_modules' ||
    BLOCKED_FILES.has(relFromRoot)
  ) {
    return null;
  }

  return resolved;
}

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

async function readJsonBody(req, maxBytes = 32768) {
  const chunks = [];
  let total = 0;

  for await (const chunk of req) {
    total += chunk.length;
    if (total > maxBytes) {
      throw new Error('Payload too large');
    }
    chunks.push(chunk);
  }

  return JSON.parse(Buffer.concat(chunks).toString('utf-8'));
}

function validateTokenMap(map) {
  if (!map || typeof map !== 'object') return false;
  return ALLOWED_THEME_ROLES.every(
    (role) => typeof map[role] === 'string' && /^#[0-9a-fA-F]{6}$/.test(map[role])
  );
}

function formatTokenBlock(tokens, indent = '  ') {
  return ALLOWED_THEME_ROLES
    .map((role) => `${indent}--md-sys-color-${role}: ${tokens[role].toLowerCase()};`)
    .join('\n');
}

function replaceBlock(css, startMarker, endMarker, newLines) {
  const pattern = new RegExp(`(${startMarker}\\r?\\n)[\\s\\S]*?(\\r?\\n\\s*${endMarker})`);
  if (!pattern.test(css)) {
    throw new Error(`Marcador não encontrado: ${startMarker}`);
  }
  return css.replace(pattern, `$1${newLines}$2`);
}

async function handleThemeApi(req, res) {
  if (req.method === 'GET') {
    const css = await fs.readFile(STYLES_PATH, 'utf-8');
    const match = css.match(/\/\* M3_THEME_META:\s*(\{.*?\})\s*\*\//);
    let meta = { source: '#6746b8', scheme: 'tonal-spot', contrast: 0 };
    if (match) {
      try {
        meta = JSON.parse(match[1]);
      } catch {
        /* fallback */
      }
    }
    sendJson(res, 200, meta);
    return;
  }

  if (req.method === 'POST') {
    let payload;
    try {
      payload = await readJsonBody(req);
    } catch {
      sendJson(res, 400, { error: 'JSON inválido ou muito grande.' });
      return;
    }

    const { source, scheme, contrast, light, dark } = payload || {};
    const validSource = typeof source === 'string' && /^#[0-9a-fA-F]{6}$/.test(source);
    const validScheme = typeof scheme === 'string' && ALLOWED_SCHEMES.has(scheme);
    const validContrast = typeof contrast === 'number' && contrast >= -1 && contrast <= 1;

    if (!validSource || !validScheme || !validContrast || !validateTokenMap(light) || !validateTokenMap(dark)) {
      sendJson(res, 400, { error: 'Tokens ou parâmetros do tema inválidos.' });
      return;
    }

    let css = await fs.readFile(STYLES_PATH, 'utf-8');
    const metaJson = JSON.stringify({
      source: source.toLowerCase(),
      scheme,
      contrast,
    });

    const metaPattern = /\/\* M3_THEME_META:\s*\{.*?\}\s*\*\//;
    if (metaPattern.test(css)) {
      css = css.replace(metaPattern, `/* M3_THEME_META: ${metaJson} */`);
    }

    css = replaceBlock(
      css,
      '\\/\\* === M3_THEME_TOKENS_LIGHT_START === \\*\\/',
      '\\/\\* === M3_THEME_TOKENS_LIGHT_END === \\*\\/',
      formatTokenBlock(light)
    );
    css = replaceBlock(
      css,
      '\\/\\* === M3_THEME_TOKENS_DARK_START === \\*\\/',
      '\\/\\* === M3_THEME_TOKENS_DARK_END === \\*\\/',
      formatTokenBlock(dark)
    );

    await fs.writeFile(STYLES_PATH, css, 'utf-8');
    sendJson(res, 200, { ok: true, source: source.toLowerCase(), scheme, contrast });
    return;
  }

  sendJson(res, 405, { error: 'Method Not Allowed' });
}

const server = http.createServer(async (req, res) => {
  try {
    const requestUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

    if (requestUrl.pathname === '/api/theme') {
      await handleThemeApi(req, res);
      return;
    }

    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Method Not Allowed');
      return;
    }

    let filePath = resolveSafePath(requestUrl.pathname);

    if (!filePath) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Forbidden');
      return;
    }

    let stats;
    try {
      stats = await fs.stat(filePath);
      if (stats.isDirectory()) {
        if (!requestUrl.pathname.endsWith('/')) {
          res.writeHead(301, { Location: `${requestUrl.pathname}/${requestUrl.search}` });
          res.end();
          return;
        }
        filePath = path.join(filePath, 'index.html');
        stats = await fs.stat(filePath);
      }
    } catch {
      if (requestUrl.pathname === '/favicon.ico') {
        res.writeHead(204);
        res.end();
        return;
      }
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end('<h1>404 - Página não encontrada</h1><p><a href="/">Voltar ao início</a></p>');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, {
      'Content-Type': contentType,
      'Content-Length': stats.size,
      'Cache-Control': 'no-cache',
    });

    if (req.method === 'HEAD') {
      res.end();
      return;
    }

    const content = await fs.readFile(filePath);
    res.end(content);
  } catch (err) {
    console.error('Erro ao processar requisição:', err);
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Internal Server Error');
  }
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`A porta ${PORT} já está em uso. Tente outra porta, ex.: PORT=3001 node server.js`);
    process.exit(1);
  }
  console.error('Erro no servidor:', err);
  process.exit(1);
});

server.listen(PORT, HOST, () => {
  console.log(`Servidor do portfólio rodando em http://localhost:${PORT}`);
});
