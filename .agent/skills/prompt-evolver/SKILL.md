---
name: prompt-evolver
description: Closed-loop prompt enrichment and self-evolution workflow triggered when compiling task prompts from design rules and brain memory, or promoting resolved defects into permanent guardrails.
---

# Self-Evolving & Enriching Prompt Skill

Use this skill to keep agent prompts lean, grounded in verified project rules, and continuously improved by real audit/build outcomes.

## 1. Enrich Before Building
Before executing a non-trivial UI/UX or frontend task, run the local prompt compiler:
```bash
node scripts/enrich-prompt.mjs --prompt "<raw user task>" --mode ui
```
It injects only the highest-signal constraints from:
- `.agent/rules/design-system.md` and `src/styles/tokens.css`
- `.agent/rules/learned-guards.md` (resolved session/audit regressions)
- WebStudio `02-brain/` global anti-patterns & agent pitfalls

## 2. Capture & Evolve After Audit or Bugfix
Whenever `ux-audit`, `visual-craft-critic`, or a browser test uncovers a real defect:
1. Record the permanent guardrail via:
   ```bash
   node scripts/enrich-prompt.mjs --log-lesson "<Short Title>::<Concrete Rule>"
   ```
2. Log cross-project pitfalls to `brain_log_agent_memory` (Brand-Firewall-clean) and taste decisions to `brain_log_learning`.

## 3. Deterministic Regression Gate
Never keep a prompt mutation blindly. After applying an enriched prompt or rule update:
1. Run `node C:/Users/Seb/Documents/WebStudio/01-engine/daemon/studio-lint.mjs --cwd .`
2. Confirm `PASS (4 rules checked)` with 0 errors. If a new rule causes false positives or bloat, tighten or revert it immediately.
