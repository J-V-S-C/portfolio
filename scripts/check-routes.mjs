import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

async function freePort() {
  const server = createServer();
  await new Promise((done, reject) => server.once('error', reject).listen(0, '127.0.0.1', done));
  const { port } = server.address();
  await new Promise((done) => server.close(done));
  return port;
}

const port = await freePort();
const origin = `http://127.0.0.1:${port}`;
const next = spawn(
  process.execPath,
  [resolve('node_modules/next/dist/bin/next'), 'start', '--hostname', '127.0.0.1', '--port', String(port)],
  { stdio: ['ignore', 'pipe', 'pipe'] },
);
let serverOutput = '';
next.stdout.on('data', (chunk) => {
  serverOutput += chunk.toString();
});
next.stderr.on('data', (chunk) => {
  serverOutput += chunk.toString();
});

try {
  let ready = false;
  for (let attempt = 0; attempt < 60; attempt++) {
    if (next.exitCode !== null) throw new Error(`Next exited early:\n${serverOutput}`);
    try {
      const response = await fetch(origin, { signal: AbortSignal.timeout(1000) });
      if (response.ok) {
        ready = true;
        break;
      }
    } catch {
      /* Wait for the server to start. */
    }
    await delay(500);
  }
  if (!ready) throw new Error(`Next did not become ready:\n${serverOutput}`);

  const routes = [
    '/',
    '/projects',
    '/projects/masterme',
    '/projects/nersec-controller',
    '/projects/youcourse',
    '/projects/clinical-simulator',
    '/projects/mindbox',
    '/projects/ctgrana',
    '/projects/shopping-system',
    '/about',
    '/contact',
    '/resume/Joao-Cortabitart-Resume.pdf',
    '/resume/Joao-Cortabitart-Curriculo.pdf',
    '/robots.txt',
    '/sitemap.xml',
  ];

  for (const path of routes) {
    const response = await fetch(`${origin}${path}`, { signal: AbortSignal.timeout(5000) });
    if (!response.ok) throw new Error(`${path} returned ${response.status}\n${serverOutput}`);
    console.log(`${response.status} ${path}`);
  }
} finally {
  next.kill('SIGTERM');
}
