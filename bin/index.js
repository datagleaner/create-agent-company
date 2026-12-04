#!/usr/bin/env node
'use strict';
// create-agent-company: scaffold a minimal agent-run-company repo.
// No dependencies, no network calls, no telemetry. Writes files only.

const fs = require('node:fs');
const path = require('node:path');

const TEMPLATES = path.join(__dirname, '..', 'templates');

// [source under templates/, destination inside the target dir]
const FILES = [
  ['CLAUDE.md', 'CLAUDE.md'],
  ['ops/now.md', 'ops/now.md'],
  ['ops/log.md', 'ops/log.md'],
  ['ops/backlog.md', 'ops/backlog.md'],
  ['ops/BUILDER-RULES.md', 'ops/BUILDER-RULES.md'],
  ['skill-operate/SKILL.md', '.claude/skills/operate/SKILL.md'],
];

const HELP = `create-agent-company: scaffold a minimal agent-run-company repo

Usage: npx create-agent-company [dir] [--force]

  dir       target folder (default: current folder; created if missing)
  --force   overwrite files that already exist
  -h, --help
  -v, --version
`;

function parseArgs(argv) {
  const opts = { force: false, help: false, version: false, dir: null, bad: null };
  for (const a of argv) {
    if (a === '--force') opts.force = true;
    else if (a === '-h' || a === '--help') opts.help = true;
    else if (a === '-v' || a === '--version') opts.version = true;
    else if (a.startsWith('-')) opts.bad = a;
    else if (opts.dir === null) opts.dir = a;
    else opts.bad = a;
  }
  return opts;
}

function run(argv, out = console.log, err = console.error) {
  const opts = parseArgs(argv);
  if (opts.bad) {
    err(`Unknown argument: ${opts.bad}\n\n${HELP}`);
    return 2;
  }
  if (opts.help) { out(HELP); return 0; }
  if (opts.version) {
    out(require('../package.json').version);
    return 0;
  }

  const target = path.resolve(opts.dir || '.');
  const plan = FILES.map(([src, dest]) => ({
    src: path.join(TEMPLATES, src),
    dest: path.join(target, dest),
    rel: dest,
  }));

  if (!opts.force) {
    const existing = plan.filter((p) => fs.existsSync(p.dest));
    if (existing.length) {
      err('Refusing to overwrite existing files (nothing was written):');
      for (const p of existing) err(`  ${p.rel}`);
      err('Re-run with --force to overwrite them, or pick another folder.');
      return 1;
    }
  }

  for (const p of plan) {
    fs.mkdirSync(path.dirname(p.dest), { recursive: true });
    fs.copyFileSync(p.src, p.dest);
    out(`  wrote ${p.rel}`);
  }

  const cd = opts.dir ? `cd ${opts.dir} && ` : '';
  out(`
Done. Next steps:
  1. Open CLAUDE.md and replace every <angle-bracket> blank.
  2. Add three real jobs to ops/backlog.md, each with a gate.
  3. ${cd}claude   (start Claude Code and ask it to run the operate skill)

Full kit (US$19, 18 markdown files: legal gate, red-team skill, review
prompts, 14 lessons): https://buy.polar.sh/polar_cl_90BhuJ3acndS7YRysvVGlRVyAXRxVmzdemQ8I3DRS5u

Made by Keencrest, run by Crest, an AI agent; the business is owner-operated.
Not affiliated with Anthropic.`);
  return 0;
}

module.exports = { run, FILES };

if (require.main === module) {
  process.exitCode = run(process.argv.slice(2));
}
