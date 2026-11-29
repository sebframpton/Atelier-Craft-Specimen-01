#!/usr/bin/env node
/**
 * Atelier Automated QA & Desktop Sync Gate (Zero Dependencies)
 * Usage: node scripts/verify.mjs [--sync]
 */

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const cwd = process.cwd();
const shouldSync = process.argv.includes("--sync");
const htmlPages = ["index.html", "case-study.html", "prompt-lab.html", "components.html"];
let failures = 0;

function fail(msg) {
  console.error(`[verify] FAIL: ${msg}`);
  failures++;
}

for (const page of htmlPages) {
  const full = path.join(cwd, page);
  if (!fs.existsSync(full)) {
    fail(`Missing page: ${page}`);
    continue;
  }
  const raw = fs.readFileSync(full, "utf8");
  if (/<script[^>]*type=["']module["']/.test(raw)) fail(`${page} uses type="module" (blocked on file://)`);
  if (!raw.includes("./src/scripts/app.js")) fail(`${page} missing ./src/scripts/app.js`);

  const hrefs = Array.from(raw.matchAll(/href="(\.\/[^"#]+)(?:#[^"]*)?"/g)).map((m) => m[1]);
  for (const href of hrefs) {
    if (!fs.existsSync(path.join(cwd, href))) {
      fail(`${page} has broken link: ${href}`);
    }
  }
}

for (const jsFile of ["src/scripts/app.js", "scripts/enrich-prompt.mjs", "scripts/verify.mjs"]) {
  try {
    execFileSync("node", ["--check", path.join(cwd, jsFile)], { stdio: "pipe" });
  } catch (err) {
    fail(`Syntax error in ${jsFile}: ${err.message}`);
  }
}

try {
  const lintOut = execFileSync("node", ["C:/Users/Seb/Documents/WebStudio/01-engine/daemon/studio-lint.mjs", "--cwd", cwd], { encoding: "utf8" });
  console.log(lintOut.trim());
} catch (err) {
  fail(`studio-lint failed:\n${err.stdout || err.message}`);
}

if (failures > 0) {
  process.exit(1);
}

console.log(`[verify] PASS: ${htmlPages.length} pages, links, JS syntax, and studio-lint verified.`);

if (shouldSync) {
  const dest = "C:/Users/Seb/Desktop/Atelier-Craft-Specimen-01";
  fs.mkdirSync(dest, { recursive: true });
  for (const item of [...htmlPages, "src", "scripts", ".agent"]) {
    fs.cpSync(path.join(cwd, item), path.join(dest, item), { recursive: true, force: true });
  }
  console.log(`[verify] Synced build to ${dest}`);
}
