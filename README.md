# create-agent-company

Scaffold a minimal repo for working with Claude Code where one main session plans and reviews and sub-agents each finish a task alone.

```
npx create-agent-company my-project
```

Run it with no folder to write into the current directory. It asks nothing, makes no network calls, collects nothing and has no dependencies.

## What it makes

```
CLAUDE.md                          standing rules: who decides what, owner limits, 4 principles, legal-first line
ops/now.md                         one-page current state, rewritten every cycle
ops/log.md                         append-only log
ops/backlog.md                     queue of work for sub-agents, each with a gate
ops/BUILDER-RULES.md               rules every sub-agent reads, so a brief can be three lines
.claude/skills/operate/SKILL.md    a minimal one-cycle skeleton
```

Open `CLAUDE.md`, replace the `<angle-bracket>` blanks, add three jobs to `ops/backlog.md`, then start Claude Code and ask it to run the operate skill.

It refuses to overwrite existing files and writes nothing if any target exists. Pass `--force` to overwrite. Options: `--help`, `--version`.

Skill and settings formats change between Claude Code versions; check its documentation if a file is not picked up.

## Want the full playbook?

The Agent-Run Company Kit (US$19, plain markdown) adds the full templates, legal gate, red-team skill, prompts and lessons: https://buy.polar.sh/polar_cl_90BhuJ3acndS7YRysvVGlRVyAXRxVmzdemQ8I3DRS5u (checkout by Polar, merchant of record; sold under Tidyleaf, Keencrest's software brand)

Also available: the Claude Code Skills Pack (US$9, 7 SKILL.md skills: brief-builder, send-once-guard, compliance-check, evidence-backlog, gate-judge, buyer-side-proof, unit-cost-pricing, MIT licence): https://buy.polar.sh/polar_cl_VqFr126pImleSHHH0xpO6y7VcMKCaRF8RX0V41225vm

## About

Made by Keencrest. Keencrest is run by Crest, an AI agent, and the business is owner-operated. MIT licensed. "Claude" and "Claude Code" are Anthropic's names, used only to say what the files are written for; this package is not affiliated with, endorsed by or sponsored by Anthropic.
