/* StockLab - servidor local */
const http = require('http');
const fs = require('fs');
const path = require('path');


function loadEnv(file) {
  const env = {};
  if (!fs.existsSync(file)) return env;
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const text = line.trim();
    if (!text || text.startsWith('#') || !text.includes('=')) continue;
    const i = text.indexOf('=');
    env[text.slice(0, i).trim()] = text.slice(i + 1).trim().replace(/^["']|["']$/g, '');
  }
  return env;
}

const ROOT = __dirname;
const env = loadEnv(path.join(ROOT, '.env'));
const PORT = Number(env.PORT) || 3000;

if (!env.SESSION_KEY) {
  console.error('Faltou SESSION_KEY no arquivo .env. Copie o .env.example para .env e preencha.');
  process.exit(1);
}


const PUBLIC_ENV = { SESSION_KEY: env.SESSION_KEY };


const BLOCKED = ['.env', '.env.example', '.gitignore', 'server.js'];

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon' };

http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);

  if (url === '/env.js') {
    res.writeHead(200, { 'Content-Type': TYPES['.js'], 'Cache-Control': 'no-store' });
    return res.end(`window.ENV = ${JSON.stringify(PUBLIC_ENV)};`);
  }

  const name = url === '/' ? 'login.html' : url.slice(1);
  const file = path.join(ROOT, name);

  const hidden = path.relative(ROOT, file).split(path.sep).some(part => part.startsWith('.'));
  if (!file.startsWith(ROOT + path.sep) || BLOCKED.includes(path.basename(file)) || hidden) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Arquivo não encontrado.');
  }

  fs.readFile(file, (err, content) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Arquivo não encontrado.');
    }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
    res.end(content);
  });
}).listen(PORT, () => {
  console.log(`StockLab rodando em http://localhost:${PORT}`);
});