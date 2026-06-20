#!/usr/bin/env node
// Dev launcher used by `bun run dev` / `npm run dev`.
//
// Next already auto-increments the port when 3000 is held by an unrelated process,
// but it hard-exits when a *second dev server for this same project* starts, because
// both share the `.next` build dir + lock. This wrapper:
//   1. Always starts on the first free port at/after PORT (default 3000).
//   2. If another dev server for this project is already running, gives this instance
//      its own build dir (`.next-dev-<port>`) so it can run alongside it instead of exiting.
import net from 'node:net';
import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const basePort = Number(process.env.PORT) || 3000;
const host = process.env.HOST || '0.0.0.0';
const PORT_SPAN = 50;

function isFree(port) {
  return new Promise((resolve) => {
    const server = net.createServer();
    server.once('error', () => resolve(false));
    server.once('listening', () => server.close(() => resolve(true)));
    server.listen(port, host);
  });
}

async function firstFreePort(start) {
  for (let p = start; p < start + PORT_SPAN; p++) {
    if (await isFree(p)) return p;
  }
  throw new Error(`No free port found in range ${start}-${start + PORT_SPAN}`);
}

// True only when the default `.next` build dir's dev lock belongs to a live process.
function defaultBuildDirInUse() {
  try {
    const info = JSON.parse(readFileSync('.next/dev/lock', 'utf8'));
    if (!info?.pid) return false;
    process.kill(info.pid, 0); // signal 0 just probes — throws if the process is gone
    return true;
  } catch {
    return false;
  }
}

const port = await firstFreePort(basePort);
const env = { ...process.env };

if (port !== basePort) {
  console.log(`[dev] port ${basePort} is taken — starting on ${port}`);
}

// When isolating into a per-port build dir, Next rewrites tsconfig.json to add that
// dir's generated type globs. Snapshot it so we can restore the clean file on exit.
let tsconfigSnapshot;
if (defaultBuildDirInUse()) {
  env.NEXT_DIST_DIR = `.next-dev-${port}`;
  console.log(`[dev] another dev server owns .next — isolating this one in ${env.NEXT_DIST_DIR}`);
  try { tsconfigSnapshot = readFileSync('tsconfig.json'); } catch {}
}

function restoreTsconfig() {
  if (tsconfigSnapshot) {
    try { writeFileSync('tsconfig.json', tsconfigSnapshot); } catch {}
    tsconfigSnapshot = undefined;
  }
}

// Resolve Next's bin via the runtime running this script so it works under both node and bun.
const require = createRequire(import.meta.url);
const nextBin = require.resolve('next/dist/bin/next');

const child = spawn(process.execPath, [nextBin, 'dev', '-p', String(port)], {
  stdio: 'inherit',
  env,
});
child.on('exit', (code) => { restoreTsconfig(); process.exit(code ?? 0); });
// Also restore if this launcher is interrupted (Ctrl-C, terminal close).
for (const sig of ['SIGINT', 'SIGTERM', 'SIGHUP']) {
  process.on(sig, () => { restoreTsconfig(); child.kill(sig); });
}
