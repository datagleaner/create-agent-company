---
name: operate
description: Run one operating cycle for this project. Use at the start of a session, on a timer, or when the owner asks how things are going. Reads state, checks results, launches the next work, rewrites ops/now.md.
---

# Operate: one cycle

1. Read ops/now.md, then CLAUDE.md, then the last entries of ops/log.md.
2. Check results. For every gate whose date has passed, read the indicator and decide: double down, refine, or kill. Write the decision in ops/log.md.
3. Collect reports. For each file in ops/reports/ not yet logged, add one line to ops/log.md and move its follow-ups into ops/backlog.md.
4. Keep builders busy. If fewer sub-agents are running than your target, pick the next items from ops/backlog.md and launch them. Each brief is three lines and points at ops/BUILDER-RULES.md.
5. Ask the owner only for money, identity, or messages sent in their name. Batch asks into one message with the exact action and what it unlocks.
6. Rewrite ops/now.md so a fresh session can pick up cold.

Stop and flag instead of proceeding when a task is unclear on legal grounds.
