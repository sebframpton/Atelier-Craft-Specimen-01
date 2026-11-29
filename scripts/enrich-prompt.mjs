#!/usr/bin/env node
/**
 * Atelier Prompt Enricher & Self-Evolver (Zero Dependencies)
 * Usage:
 *   node scripts/enrich-prompt.mjs --prompt "Build a pricing table" --mode ui
 *   node scripts/enrich-prompt.mjs --log-lesson "File CORS::Use defer + IIFE instead of type=module"
 */

import fs from "node:fs";
import path from "node:path";

const cwd = process.cwd();
const args = process.argv.slice(2);

function getArg(flag, fallback = "") {
  const idx = args.indexOf(flag);
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : fallback;
}

const rawPrompt = getArg("--prompt");
const mode = getArg("--mode", "ui");
const lessonArg = getArg("--log-lesson");

const guardsPath = path.join(cwd, ".agent", "rules", "learned-guards.md");

if (lessonArg) {
  const [title, rule] = lessonArg.split("::").map((s) => s.trim());
  if (!title || !rule) {
    console.error('Usage: --log-lesson "Title::Concrete guardrail rule"');
    process.exit(1);
  }
  const header = "# Learned Prompt Guardrails\n\nAuto-captured from audits and resolved defects:\n\n";
  const existing = fs.existsSync(guardsPath) ? fs.readFileSync(guardsPath, "utf8") : header;
  const entry = `- **${title}**: ${rule}\n`;
  if (!existing.includes(entry)) {
    fs.mkdirSync(path.dirname(guardsPath), { recursive: true });
    fs.writeFileSync(guardsPath, existing + entry, "utf8");
    console.log(`[prompt-evolver] Added guardrail to .agent/rules/learned-guards.md: ${title}`);
  } else {
    console.log(`[prompt-evolver] Guardrail already exists: ${title}`);
  }
  process.exit(0);
}

if (!rawPrompt) {
  console.error('Usage: node scripts/enrich-prompt.mjs --prompt "Your task" [--mode ui|wireframe|audit]');
  process.exit(1);
}

const tokensPath = path.join(cwd, "src", "styles", "tokens.css");
const tokensRaw = fs.existsSync(tokensPath) ? fs.readFileSync(tokensPath, "utf8") : "";
const tokenNames = Array.from(new Set(tokensRaw.match(/--[a-z0-9-]+(?=\s*:)/g) || [])).slice(0, 18);

const learnedGuards = fs.existsSync(guardsPath)
  ? fs.readFileSync(guardsPath, "utf8").split("\n").filter((l) => l.startsWith("- ")).slice(-6)
  : [
      "- **File Protocol CORS**: Use `<script defer src=\"...\">` with an IIFE, never `type=\"module\"`, for local static HTML.",
      "- **WCAG & APCA Parity**: Keep `--status-warning` >= 4.5:1, `--ink-muted` >= APCA Lc 75, and `.monument-footer` dark in both themes.",
      "- **Numeric Stability**: Apply `font-variant-numeric: tabular-nums` to all live counters and readouts.",
      "- **Mobile Overflow & Targets**: Prevent horizontal overflow (`overflow-x: clip` on `main`) and enforce >= 44px touch targets below `780px`."
    ];

const modeInstructions = {
  wireframe: "Output a text-first wireframe (User Goal, Primary CTA, IA Hierarchy, Component Mapping, Edge Cases) and pause for approval.",
  audit: "Inspect at 1440x900 and 375x812, skip generic praise, and rank concrete issues High/Medium/Low with exact fixes.",
  ui: "Compose existing classes from layout.css/components.css, include loading/empty/error/disabled states, and pass studio-lint.mjs."
};

const enriched = [
  `## Task`,
  rawPrompt.trim(),
  ``,
  `## Mode Directive (${mode})`,
  modeInstructions[mode] || modeInstructions.ui,
  ``,
  `## Design System Tokens (Zero Hex — OKLCH Only)`,
  tokenNames.length ? tokenNames.join(", ") : "--surface-canvas, --ink-primary, --accent-primary, --border-hairline",
  ``,
  `## Active Learned Guardrails`,
  ...learnedGuards,
  ``,
  `## Hard-Lint Gate`,
  `- Zero hardcoded hex colors, zero important overrides, zero unscoped all-property transitions, zero AI-slop copy.`
].join("\n");

console.log(enriched);
