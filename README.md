# Atelier · Craft Specimen 01

A zero-dependency, 4-page interactive UI/UX specimen and anti-slop engineering kit built with semantic HTML5, 100% `oklch()` design tokens, and deferred vanilla JavaScript.

## Pages
- **`index.html`** — Craft Specimen 01: Asymmetric 12-column editorial grid, Slop vs. Craft switcher, reading measure slider, OKLCH Contrast Studio, 5-Dimension De-Slop Workbench, Vernier Type-Scale SVG dial, and 9-Pass Audit Checklist.
- **`case-study.html`** — Fixed-Scope Sprint Calculator, 40ms Input-to-Paint SVG diagram, and `Print Proof` (`@media print`) tear-sheet mode.
- **`components.html`** — Live OKLCH token swatches and 5-state component resilience matrix (`ready`, `loading`, `empty`, `error`, `disabled`).
- **`prompt-lab.html`** — Interactive self-evolving prompt compiler with toggleable guardrail packs and session evolution log.

## Quick Start
Open `index.html` directly in a browser (`file://` works out of the box), or serve locally:
```bash
python -m http.server 4173 --bind 127.0.0.1
```

## CLI & QA Gate
```bash
# Enrich a task prompt with active tokens & learned guardrails
node scripts/enrich-prompt.mjs --prompt "Build a pricing table" --mode ui

# Capture a new lesson into .agent/rules/learned-guards.md
node scripts/enrich-prompt.mjs --log-lesson "Title::Concrete guardrail rule"

# Verify all 4 pages, links, JS syntax, studio-lint, and sync to Desktop
node scripts/verify.mjs --sync
```
