// A dependency-free local preview server. It only serves this project directory.
import http from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root = fileURLToPath(new URL('.',import.meta.url));
const port = Number(process.env.PORT || 4173);
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.jpg':'image/jpeg','.png':'image/png','.ico':'image/x-icon'};
const server = http.createServer(async (request,response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url,'http://localhost').pathname);
    if (pathname.split('/').some(part => part.startsWith('.') && part !== '')) {response.writeHead(404);response.end('Not found');return;}
    const target = path.resolve(root,`.${pathname === '/' ? '/index.html' : pathname}`);
    const relative = path.relative(root,target);
    if (relative.startsWith('..') || path.isAbsolute(relative)) {response.writeHead(403);response.end('Forbidden');return;}
    const info = await stat(target);
    if (!info.isFile()) throw new Error('Not a file');
    const content = await readFile(target);
    response.writeHead(200,{'Content-Type':types[path.extname(target)] || 'application/octet-stream','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
    response.end(content);
  } catch {response.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});response.end('Not found');}
});
server.listen(port,'127.0.0.1',() => process.stdout.write(`Local: http://127.0.0.1:${port}\n`));
process.on('SIGINT',() => server.close(() => process.exit(0)));
