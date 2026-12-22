import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isWin = process.platform === 'win32';
const npmCmd = isWin ? 'npm.cmd' : 'npm';

function launch(label, colorCode, cwd, args) {
  const child = spawn(npmCmd, args, {
    cwd: path.join(__dirname, cwd),
    shell: isWin,
    stdio: ['inherit', 'pipe', 'pipe']
  });

  const prefix = `\x1b[${colorCode}m[${label}]\x1b[0m `;
  const forward = (stream, target) => {
    let buffer = '';
    stream.on('data', (chunk) => {
      buffer += chunk.toString();
      const lines = buffer.split(/\r?\n/);
      buffer = lines.pop() ?? '';
      for (const line of lines) {
        if (line.length > 0) target.write(`${prefix}${line}\n`);
      }
    });
    stream.on('end', () => {
      if (buffer.length > 0) target.write(`${prefix}${buffer}\n`);
    });
  };

  forward(child.stdout, process.stdout);
  forward(child.stderr, process.stderr);
  return child;
}

console.log('Iniciando IREMUJER (Backend :3001 + Frontend :5173)...');
const backend = launch('BACKEND', '36', 'Backend', ['run', 'dev']);
const frontend = launch('FRONTEND', '35', 'Frontend', ['run', 'dev']);

function shutdown() {
  backend.kill('SIGINT');
  frontend.kill('SIGINT');
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

backend.on('exit', (code) => {
  if (code !== null && code !== 0) {
    console.error(`[BACKEND] Finalizó con código ${code}`);
  }
});

frontend.on('exit', (code) => {
  if (code !== null && code !== 0) {
    console.error(`[FRONTEND] Finalizó con código ${code}`);
  }
});
