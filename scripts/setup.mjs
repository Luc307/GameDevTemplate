import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';

const windows = process.platform === 'win32';
const npm = process.env.npm_execpath;
const venv = resolve('.graphify-venv');
const venvPython = resolve(venv, windows ? 'Scripts/python.exe' : 'bin/python');

function probe(command, args) {
  return spawnSync(command, args, { encoding: 'utf8' });
}

function run(command, args) {
  const result = spawnSync(command, args, { stdio: 'inherit' });
  if (result.error || result.status !== 0) {
    throw new Error(`${command} ${args.join(' ')} failed.`, { cause: result.error });
  }
}

function findPython() {
  const pythonOptions = [[venvPython], ['python3'], ['python'], ['py', '-3']];
  const available = pythonOptions.flatMap(([command, ...args]) => {
    const result = probe(command, [
      ...args, '-c', 'import sys; assert sys.version_info >= (3, 10); print(sys.executable)',
    ]);
    return result.status === 0 ? [result.stdout.trim()] : [];
  });

  if (!available.length) {
    throw new Error('Python 3.10+ with venv is required to set up Graphify.');
  }

  return available;
}

function setUpGraphify(available) {
  let python = available.find((path) => probe(path, ['-c', 'import graphify']).status === 0);
  if (!python) {
    if (!existsSync(venvPython)) run(available[0], ['-m', 'venv', venv]);
    run(venvPython, ['-m', 'pip', 'install', 'graphifyy==0.9.132']);
    python = venvPython;
  }

  if (!existsSync('graphify-out/graph.json')) {
    run(python, ['-m', 'graphify', 'extract', '.', '--code-only']);
  }

  const gitDir = probe('git', ['rev-parse', '--git-dir']);
  if (gitDir.status !== 0) {
    console.warn('Graphify: no Git checkout found. Commit hook skipped.');
    return;
  }
  if (probe('git', ['config', '--get', 'core.hooksPath']).status === 0) {
    console.warn('Graphify: a custom Git hooks path is configured. Commit hook skipped.');
    return;
  }
  const hook = resolve(gitDir.stdout.trim(), 'hooks/post-commit');
  if (existsSync(hook)) {
    console.log('Graphify: existing post-commit hook kept.');
    return;
  }

  const executable = (windows ? python.replaceAll('\\', '/') : python).replaceAll("'", "'\\''");
  mkdirSync(dirname(hook), { recursive: true });
  writeFileSync(
    hook,
    `#!/bin/sh\n# GameDevTemplate Graphify hook\n'${executable}' -m graphify extract . --code-only\n`,
    { flag: 'wx', mode: 0o755 },
  );
  console.log('Graphify: installed post-commit hook.');
}

try {
  if (!npm) throw new Error('Start the setup with npm run setup.');
  const [major, minor] = process.versions.node.split('.').map(Number);
  if (!(major === 22 && minor >= 12) && major < 24) {
    throw new Error('Use Node.js 24 LTS or Node.js 22.12+ on the 22.x release line.');
  }
  const python = findPython();
  if (probe(process.execPath, [npm, 'ls', '--depth=0']).status !== 0) {
    run(process.execPath, [npm, 'ci']);
  }
  run(process.execPath, [npm, 'exec', '--', 'playwright', 'install', 'chromium']);
  setUpGraphify(python);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
