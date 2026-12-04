import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const bin = path.join(here, '..', 'bin', 'index.js');
const pkg = JSON.parse(fs.readFileSync(path.join(here, '..', 'package.json'), 'utf8'));

const EXPECTED = [
  'CLAUDE.md',
  'ops/now.md',
  'ops/log.md',
  'ops/backlog.md',
  'ops/BUILDER-RULES.md',
  '.claude/skills/operate/SKILL.md',
];

const cli = (args, cwd) => spawnSync(process.execPath, [bin, ...args], { cwd, encoding: 'utf8' });
const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'cac-'));

test('scaffolds all files into a new dir', () => {
  const base = tmp();
  const r = cli(['proj'], base);
  assert.equal(r.status, 0, r.stderr);
  for (const f of EXPECTED) {
    const p = path.join(base, 'proj', f);
    assert.ok(fs.existsSync(p), `missing ${f}`);
    assert.ok(fs.statSync(p).size > 50, `${f} is empty`);
  }
  assert.match(r.stdout, /Next steps/);
});

test('scaffolds into cwd when no dir given', () => {
  const base = tmp();
  const r = cli([], base);
  assert.equal(r.status, 0, r.stderr);
  assert.ok(fs.existsSync(path.join(base, 'CLAUDE.md')));
});

test('refuses to overwrite, writes nothing, unless --force', () => {
  const base = tmp();
  fs.mkdirSync(path.join(base, 'ops'));
  fs.writeFileSync(path.join(base, 'ops', 'now.md'), 'MINE');
  const r = cli([], base);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /ops\/now\.md/);
  assert.equal(fs.readFileSync(path.join(base, 'ops', 'now.md'), 'utf8'), 'MINE');
  assert.ok(!fs.existsSync(path.join(base, 'CLAUDE.md')), 'partial write happened');

  const f = cli(['--force'], base);
  assert.equal(f.status, 0, f.stderr);
  assert.notEqual(fs.readFileSync(path.join(base, 'ops', 'now.md'), 'utf8'), 'MINE');
});

test('unknown flag fails with status 2 and writes nothing', () => {
  const base = tmp();
  const r = cli(['--bogus'], base);
  assert.equal(r.status, 2);
  assert.ok(!fs.existsSync(path.join(base, 'CLAUDE.md')));
});

test('package.json meets the publish constraints', () => {
  assert.equal(pkg.name, 'create-agent-company');
  assert.match(pkg.version, /^\d+\.\d+\.\d+$/);
  assert.equal(pkg.license, 'MIT');
  assert.ok(pkg.bin['create-agent-company']);
  assert.equal(pkg.dependencies, undefined);
  assert.equal(pkg.devDependencies, undefined);
  for (const k of ['preinstall', 'install', 'postinstall', 'prepare']) {
    assert.equal(pkg.scripts?.[k], undefined, `${k} script present`);
  }
  assert.match(pkg.engines.node, />=18/);
});

test('code makes no network calls', () => {
  const src = fs.readFileSync(bin, 'utf8');
  assert.doesNotMatch(src, /require\(['"](node:)?(https?|net|dns|tls|dgram)['"]\)|fetch\(|XMLHttpRequest/);
});

test('success output and README point to a live checkout, not a placeholder', () => {
  const base = tmp();
  const r = cli([], base);
  assert.equal(r.status, 0);
  assert.match(r.stdout, /https:\/\/buy\.polar\.sh\/polar_cl_\w+/);
  const readme = fs.readFileSync(new URL('../README.md', import.meta.url), 'utf8');
  assert.match(readme, /https:\/\/buy\.polar\.sh\/polar_cl_\w+/);
  assert.ok(!readme.includes('Notes for the desk'));
});
