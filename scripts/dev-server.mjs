import { createServer } from 'node:http';
import { watch } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';

const root = resolve('.');
const port = Number(process.env.PORT || 5173);
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml' };

const clients = new Set();
const server = createServer(async (request, response) => {
  if (request.url === '/__events') {
    response.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
    clients.add(response);
    request.on('close', () => clients.delete(response));
    return;
  }
  const pathname = decodeURIComponent(new URL(request.url, `http://${request.headers.host}`).pathname);
  let file = resolve(root, `.${pathname === '/' ? '/index.html' : pathname}`);
  if (file !== root && !file.startsWith(root + sep)) {
    response.writeHead(403).end('Forbidden');
    return;
  }
  try {
    if ((await stat(file)).isDirectory()) file = resolve(file, 'index.html');
    const body = await readFile(file, 'utf8');
    const liveReload = `<script>const es=new EventSource('/__events');es.onmessage=()=>location.reload();</script>`;
    response.writeHead(200, { 'Content-Type': types[extname(file)] || 'text/plain; charset=utf-8' });
    response.end(file.endsWith('.html') ? body.replace('</body>', `${liveReload}</body>`) : body);
  } catch {
    response.writeHead(404).end('Not found');
  }
}).listen(port, '127.0.0.1', () => console.log(`Dev server: http://127.0.0.1:${port}`));

watch(root, { recursive: true }, (_event, filename) => {
  if (filename && (filename.includes('node_modules') || filename.startsWith('.git') || filename.startsWith('screenshots/') || filename.startsWith('test-results/'))) return;
  for (const client of clients) client.write('data: reload\n\n');
});
