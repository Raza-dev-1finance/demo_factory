import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

// Only these files are served, so nothing else in the project is reachable.
const files = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/styles.css': ['styles.css', 'text/css; charset=utf-8'],
  '/src/app.js': ['src/app.js', 'text/javascript; charset=utf-8'],
  '/src/calc.js': ['src/calc.js', 'text/javascript; charset=utf-8'],
};
const port = Number(process.env.PORT) || 4173;

createServer(async (request, response) => {
  const file = files[request.url.split('?')[0]];
  if (!file) {
    response.writeHead(404, { 'Content-Type': 'text/plain' }).end('Not found');
    return;
  }
  try {
    const body = await readFile(new URL(file[0], import.meta.url));
    response.writeHead(200, { 'Content-Type': file[1] }).end(body);
  } catch {
    response.writeHead(500, { 'Content-Type': 'text/plain' }).end('Could not read file');
  }
}).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}`));
