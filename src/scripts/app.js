/* ==========================================================================
   CRAFT SPECIMEN 01 — Interactive Specimen & Audit Controller
   ========================================================================== */

(() => {
"use strict";

const STORAGE_THEME = "atelier-theme";
const STORAGE_AUDIT = "atelier-audit-v1";

/* 1. Theme Toggle (Light Warm Paper / Dark Matte Charcoal) */
const root = document.documentElement;
const themeBtn = document.getElementById("toggle-theme");

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  const isDark = theme === "dark";
  themeBtn.setAttribute("aria-pressed", String(isDark));
  themeBtn.textContent = isDark ? "Light Paper" : "Dark Ink";
  localStorage.setItem(STORAGE_THEME, theme);
}

const savedTheme = localStorage.getItem(STORAGE_THEME);
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

themeBtn.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
});

/* 2. Inspectable 12-Column Grid Overlay ('G' key or button) */
const gridOverlay = document.getElementById("grid-overlay");
const gridBtn = document.getElementById("toggle-grid");

function toggleGrid(forceState) {
  const current = gridOverlay.getAttribute("data-visible") === "true";
  const next = typeof forceState === "boolean" ? forceState : !current;
  gridOverlay.setAttribute("data-visible", String(next));
  gridBtn.setAttribute("aria-pressed", String(next));
}

gridBtn.addEventListener("click", () => toggleGrid());
document.addEventListener("keydown", (e) => {
  if (e.key.toLowerCase() === "g" && !e.metaKey && !e.ctrlKey && !e.altKey) {
    const tag = document.activeElement?.tagName;
    if (tag !== "INPUT" && tag !== "TEXTAREA") {
      toggleGrid();
    }
  }
});

/* 3. Hero Specimen Switcher (Craft vs. AI Slop) */
const specimenStage = document.getElementById("specimen-stage");
const craftBtn = document.getElementById("mode-craft");
const slopBtn = document.getElementById("mode-slop");
const specTag = document.getElementById("spec-tag");
const specHeading = document.getElementById("spec-heading");
const specCopy = document.getElementById("spec-copy");
const specList = document.getElementById("spec-list");
const specCta = document.getElementById("spec-cta");
const specDiag = document.getElementById("specimen-diag");

const SPECIMEN_MODES = {
  craft: {
    tag: "Fixed Scope · 10 Days",
    heading: "Design System & Production Build",
    copy: "One audited component library, semantic OKLCH tokens, and WCAG AA contrast verified across mobile and desktop.",
    items: [
      ["Token Architecture", "OKLCH + clamp()"],
      ["Accessibility Target", "WCAG 2.2 AA"],
      ["Motion Budget", "transform / opacity"]
    ],
    cta: "Book Technical Review",
    diag: "<strong>Craft diagnosis:</strong> Display serif contrasts with sans body, 1px hairline borders replace drop-shadow blur, and specific deliverables replace vague adjectives."
  },
  slop: {
    tag: "✨ NEXT-GEN AI PLATFORM",
    heading: "Supercharge Your Digital Future Today 🚀",
    copy: "Transform your modern workflow with our revolutionary, AI-powered all-in-one cloud solution.",
    items: [
      ["⚡ Blazing Fast", "10x Velocity"],
      ["🎨 Pixel Perfect", "Modern UI"],
      ["🔒 Enterprise Grade", "Next-Gen Scale"]
    ],
    cta: "Get Started Free →",
    diag: "<strong>Slop diagnosis:</strong> Centered stack, purple-blue gradient glow, uniform sans weights, emoji bullets, and hollow hype adjectives."
  }
};

function setSpecimenMode(mode) {
  const data = SPECIMEN_MODES[mode];
  specimenStage.setAttribute("data-mode", mode);
  craftBtn.setAttribute("aria-pressed", String(mode === "craft"));
  slopBtn.setAttribute("aria-pressed", String(mode === "slop"));
  specTag.textContent = data.tag;
  specHeading.textContent = data.heading;
  specCopy.textContent = data.copy;
  specList.replaceChildren(
    ...data.items.map(([label, value]) => {
      const li = document.createElement("li");
      const s1 = document.createElement("span");
      const s2 = document.createElement("span");
      s1.textContent = label;
      s2.textContent = value;
      li.append(s1, s2);
      return li;
    })
  );
  specCta.textContent = data.cta;
  specDiag.innerHTML = data.diag;
}

craftBtn?.addEventListener("click", () => setSpecimenMode("craft"));
slopBtn?.addEventListener("click", () => setSpecimenMode("slop"));

/* 4. Reading Measure Slider (56ch-68ch target) */
const measureSlider = document.getElementById("measure-slider");
const measureVal = document.getElementById("measure-val");
const measureText = document.getElementById("measure-text");
const measureVerdict = document.getElementById("measure-verdict");

measureSlider?.addEventListener("input", () => {
  const ch = Number(measureSlider.value);
  measureVal.textContent = `${ch}ch`;
  measureText.style.maxWidth = `${ch}ch`;

  if (ch < 48) {
    measureVerdict.textContent = `Status: Too narrow (${ch}ch) — excessive line breaks interrupt reading flow.`;
  } else if (ch <= 68) {
    measureVerdict.textContent = `Status: Optimal scanning zone (${ch}ch within 56ch–68ch).`;
  } else {
    measureVerdict.textContent = `Status: Too wide (${ch}ch) — eye loses left-margin anchor on return sweep.`;
  }
});

/* 5. Edge-Case Resilience Switcher */
const edgeBox = document.getElementById("edge-box");
const edgeNote = document.getElementById("edge-note");
const edgeButtons = document.querySelectorAll("[data-edge]");

const EDGE_STATES = {
  happy: {
    html: `<div class="edge-box__row"><span class="edge-box__name">Alex Rivera</span><span class="badge badge--ok">Active</span></div><p class="specimen-card__copy">3 active deployments · Last synced 4m ago</p>`,
    note: "Happy path: short 11-char name and 3 items. Never stop testing here."
  },
  overflow: {
    html: `<div class="edge-box__row"><span class="edge-box__name">Bartholomew-Maximilian_von_Wolfeschlegelsteinhausenbergerdorff</span><span class="badge badge--warn">Long String</span></div><p class="specimen-card__copy">148 deployments · Synced from eu-central-production-cluster-04</p>`,
    note: "Stress test: min-width: 0 and overflow-wrap: anywhere prevent flex/grid blowout."
  },
  empty: {
    html: `<div class="edge-box__row"><span class="edge-box__name">No deployments yet</span><span class="badge badge--warn">Empty State</span></div><p class="specimen-card__copy">Connect a repository to run your first lint and contrast check.</p>`,
    note: "Empty state: explains what is missing and gives a clear next action instead of a blank box."
  },
  error: {
    html: `<div class="edge-box__row"><span class="edge-box__name">Sync failed (HTTP 503)</span><span class="badge badge--error">Retryable</span></div><p class="specimen-card__copy">Upstream registry timed out after 8s. Local draft remains preserved.</p>`,
    note: "Error state: states the exact cause, confirms data safety, and avoids generic 'Something went wrong'."
  }
};

edgeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.getAttribute("data-edge");
    edgeButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    edgeBox.innerHTML = EDGE_STATES[key].html;
    edgeNote.textContent = EDGE_STATES[key].note;
  });
});

/* 6. 5-Dimension De-Slop Workbench (Accessible ARIA Tablist) */
const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
const wbSlopTitle = document.getElementById("wb-slop-title");
const wbSlopDesc = document.getElementById("wb-slop-desc");
const wbSlopCode = document.getElementById("wb-slop-code");
const wbCraftTitle = document.getElementById("wb-craft-title");
const wbCraftDesc = document.getElementById("wb-craft-desc");
const wbCraftCode = document.getElementById("wb-craft-code");
const wbPanel = document.getElementById("panel-workbench");

const WORKBENCH_DATA = {
  layout: {
    slopTitle: "Centered Hero + 3 Equal Cards",
    slopDesc: "Every section centers a pill badge, a 3-line headline, and three identical rounded-xl cards stacked back-to-back.",
    slopCode: `/* Uniform, monotonous cadence */
.hero { text-align: center; padding: 80px 16px; }
.cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.card { border-radius: 16px; padding: 24px; }`,
    craftTitle: "Asymmetric 12-Col Grid + Alternating Density",
    craftDesc: "Pair weighted 7/5 splits with full-width hairlines and open typographic bands so the eye rests between dense modules.",
    craftCode: `/* Weighted editorial rhythm */
.editorial-grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); }
.hero-copy { grid-column: span 7; }
.hero-specimen { grid-column: span 5; }`
  },
  color: {
    slopTitle: "Purple Mesh Gradients + Hardcoded Hex",
    slopDesc: "Neon violet-to-blue linear gradients, glowing box-shadows, and raw #hex values scattered across components.",
    slopCode: `/* Fragile & visually noisy */
.cta {
  background: linear-gradient(90deg, rgb(121 40 202), rgb(255 0 128));
  box-shadow: 0 12px 40px rgb(121 40 202 / 0.45);
}`,
    craftTitle: "60-30-10 OKLCH Tokens + 1px Hairlines",
    craftDesc: "Quiet neutral surfaces, 1px structural borders, and one restrained accent token with guaranteed WCAG AA contrast.",
    craftCode: `/* Perceptually uniform & themeable */
.btn--primary {
  background-color: var(--accent-primary);
  color: var(--ink-on-accent);
  border: 1px solid transparent;
}`
  },
  type: {
    slopTitle: "Single-Font Uniformity (Inter Everywhere)",
    slopDesc: "Using one geometric sans-serif for display, body, and labels, relying only on font-weight: 700 for hierarchy.",
    slopCode: `/* Flat typographic voice */
body, h1, h2, .label { font-family: "Inter", sans-serif; }
h1 { font-size: 48px; font-weight: 800; }`,
    craftTitle: "Display Serif + Humanist Sans + Mono Roles",
    craftDesc: "Distinct font families, fluid clamp() scales, tight display tracking, and constrained 62ch prose measure.",
    craftCode: `/* Clear role contrast */
.font-display { font-family: var(--font-display); letter-spacing: -0.025em; }
.measure-prose { max-width: 62ch; line-height: 1.62; }
.font-mono-label { font-family: var(--font-mono); letter-spacing: 0.06em; }`
  },
  states: {
    slopTitle: "Happy Path + Unscoped Motion",
    slopDesc: "Components break on long strings, lack keyboard focus rings, and animate all layout properties at once.",
    slopCode: `/* Layout thrash & missing focus */
.card { transition-duration: 300ms; transition-property: width, height, margin; }
.card:focus { outline: none; }`,
    craftTitle: "Scoped GPU Motion + Edge-Case Resilience",
    craftDesc: "Animate only transform/opacity/color, honor prefers-reduced-motion, and test 38-char names, empty, and error states.",
    craftCode: `/* Explicit, reduced-motion safe */
.btn {
  transition: background-color 150ms var(--ease-out),
              transform 150ms var(--ease-out);
}
:focus-visible { outline: 2px solid var(--accent-primary); }`
  },
  copy: {
    slopTitle: "Breathless AI Marketing Clichés",
    slopDesc: "Vague promises ('supercharge', 'revolutionary', 'next-gen') paired with rocket and sparkle emojis.",
    slopCode: `<!-- Empty claims -->
<h1>✨ Supercharge Your Future Today 🚀</h1>
<p>Transform your team with next-gen cloud velocity.</p>`,
    craftTitle: "Concrete, Verifiable Human Language",
    craftDesc: "State what the product does, how long it takes, and what standard it meets—in plain language.",
    craftCode: `<!-- Specific & verifiable -->
<h1>Stop shipping statistical websites.</h1>
<p>One audited component library, semantic OKLCH tokens, and WCAG AA contrast.</p>`
  }
};

function selectTab(tab) {
  const dim = tab.getAttribute("data-dim");
  const d = WORKBENCH_DATA[dim];
  tabs.forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
  wbPanel.setAttribute("aria-labelledby", tab.id);
  wbSlopTitle.textContent = d.slopTitle;
  wbSlopDesc.textContent = d.slopDesc;
  wbSlopCode.textContent = d.slopCode;
  wbCraftTitle.textContent = d.craftTitle;
  wbCraftDesc.textContent = d.craftDesc;
  wbCraftCode.textContent = d.craftCode;
}

tabs.forEach((tab, idx) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", (e) => {
    let nextIdx = idx;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = tabs.length - 1;
    else return;
    e.preventDefault();
    tabs[nextIdx].focus();
    selectTab(tabs[nextIdx]);
  });
});

/* 7. 9-Pass Pre-Ship Audit Checklist & DESIGN.md Exporter */
const auditItems = Array.from(document.querySelectorAll("#audit-list .checklist__item"));
const auditScore = document.getElementById("audit-score");
const auditFill = document.getElementById("audit-fill");
const resetAuditBtn = document.getElementById("reset-audit");
const copyDesignBtn = document.getElementById("copy-design-md");
const copyStatus = document.getElementById("copy-status");

function loadAuditState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_AUDIT) || "{}");
  } catch {
    return {};
  }
}

function updateAuditUI() {
  const state = {};
  let checkedCount = 0;
  auditItems.forEach((item) => {
    const id = item.getAttribute("data-id");
    const cb = item.querySelector('input[type="checkbox"]');
    state[id] = cb.checked;
    item.setAttribute("data-checked", String(cb.checked));
    if (cb.checked) checkedCount++;
  });
  localStorage.setItem(STORAGE_AUDIT, JSON.stringify(state));
  auditScore.textContent = `${checkedCount} / ${auditItems.length}`;
  auditFill.style.width = `${(checkedCount / auditItems.length) * 100}%`;
}

const initialAudit = loadAuditState();
auditItems.forEach((item) => {
  const id = item.getAttribute("data-id");
  const cb = item.querySelector('input[type="checkbox"]');
  cb.checked = Boolean(initialAudit[id]);
  cb.addEventListener("change", updateAuditUI);
});
if (auditItems.length) updateAuditUI();

resetAuditBtn?.addEventListener("click", () => {
  auditItems.forEach((item) => {
    item.querySelector('input[type="checkbox"]').checked = false;
  });
  updateAuditUI();
});

const DESIGN_MD_TEMPLATE = `# DESIGN.md — Anti-Slop Craft Ruleset
1. Tokens Only: Use semantic OKLCH CSS variables. Zero hardcoded #hex in components.
2. Typography: Separate Display, Body, and Mono roles. Never use single-weight Inter everywhere.
3. Measure: Constrain long-form prose to 56ch–68ch.
4. Layout: Use asymmetric 12-col grids and alternate section density. Never stack 3 identical card grids.
5. Color: Follow 60-30-10 restraint. No purple-blue mesh gradients or neon glow shadows.
6. Motion: Animate only transform/opacity/color. Never use unscoped all-property transitions. Honor prefers-reduced-motion.
7. Edge Cases: Design for 38+ char strings, empty states, and retryable errors.
8. Accessibility: Verify >= 4.5:1 text contrast and visible :focus-visible rings in Light and Dark modes.
9. Copy: Plain, verifiable human language. Zero emoji bullets or AI clichés.`;

copyDesignBtn?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(DESIGN_MD_TEMPLATE);
    copyStatus.textContent = "Copied DESIGN.md ruleset to clipboard.";
  } catch {
    copyStatus.textContent = "Clipboard blocked — copy from source src/scripts/app.js.";
  }
});

/* 8. Sticky Split-Scroll Chapters (Click, Keyboard & IntersectionObserver) */
const chapterCards = Array.from(document.querySelectorAll(".chapter-card"));
const stickyTag = document.getElementById("sticky-tag");
const stickyTitle = document.getElementById("sticky-title");
const stickyDesc = document.getElementById("sticky-desc");
const stickyRule = document.getElementById("sticky-rule");
const stickySvgSlot = document.getElementById("sticky-svg-slot");

const CHAPTER_STATES = [
  {
    tag: "Chapter 01 · Pinned Context",
    title: "Sticky Split-Scroll",
    desc: "One column stays anchored via position: sticky while chapters scroll beside it—eliminating disorienting jumps.",
    rule: "CSS: position: sticky; top: 5.5rem;",
    svg: `<svg class="svg-diagram" viewBox="0 0 280 96" aria-hidden="true"><rect x="10" y="10" width="96" height="76" fill="var(--diagram-fill)" stroke="var(--diagram-signal)" stroke-width="1.5" /><rect x="18" y="18" width="48" height="8" fill="var(--diagram-signal)" /><rect x="120" y="10" width="150" height="20" fill="var(--diagram-fill)" stroke="var(--diagram-stroke)" /><rect x="120" y="38" width="150" height="20" fill="var(--diagram-fill)" stroke="var(--diagram-stroke)" /><rect x="120" y="66" width="150" height="20" fill="var(--diagram-fill)" stroke="var(--diagram-stroke)" /></svg>`
  },
  {
    tag: "Chapter 02 · Atmospheric Craft",
    title: "Print Grain & Hairlines",
    desc: "A 3% SVG fractal-noise overlay and 1px structural borders give flat canvases physical warmth with zero external images.",
    rule: "CSS: opacity: 0.032; pointer-events: none;",
    svg: `<svg class="svg-diagram" viewBox="0 0 280 96" aria-hidden="true"><rect x="14" y="14" width="252" height="68" fill="var(--diagram-fill)" stroke="var(--diagram-stroke)" /><line x1="14" y1="36" x2="266" y2="36" stroke="var(--diagram-stroke)" /><line x1="14" y1="58" x2="266" y2="58" stroke="var(--diagram-stroke)" /><circle cx="232" cy="48" r="24" fill="var(--ink-blueprint-bg)" stroke="var(--ink-blueprint)" stroke-width="1.5" /><text x="232" y="52" text-anchor="middle" fill="var(--ink-blueprint)" font-family="var(--font-mono)" font-size="10">3%</text></svg>`
  },
  {
    tag: "Chapter 03 · Archival Authority",
    title: "Editorial Index Rows",
    desc: "Monospace-indexed rows replace repetitive card grids, letting visitors scan titles first and expand details on demand.",
    rule: "ARIA: aria-expanded + hidden drawer",
    svg: `<svg class="svg-diagram" viewBox="0 0 280 96" aria-hidden="true"><line x1="12" y1="20" x2="268" y2="20" stroke="var(--diagram-stroke)" /><text x="16" y="36" fill="var(--ink-muted)" font-family="var(--font-mono)" font-size="10">01 /</text><rect x="52" y="27" width="120" height="10" fill="var(--diagram-fill)" stroke="var(--diagram-stroke)" /><text x="258" y="36" fill="var(--diagram-signal)" font-family="var(--font-mono)" font-size="12">+</text><line x1="12" y1="48" x2="268" y2="48" stroke="var(--diagram-stroke)" /><rect x="52" y="54" width="200" height="22" fill="var(--ink-blueprint-bg)" stroke="var(--ink-blueprint)" /></svg>`
  }
];

function activateChapter(index) {
  const data = CHAPTER_STATES[index];
  if (!data) return;
  chapterCards.forEach((card, i) => card.setAttribute("data-active", String(i === index)));
  stickyTag.textContent = data.tag;
  stickyTitle.textContent = data.title;
  stickyDesc.textContent = data.desc;
  stickyRule.textContent = data.rule;
  if (stickySvgSlot && data.svg) stickySvgSlot.innerHTML = data.svg;
}

chapterCards.forEach((card, idx) => {
  card.addEventListener("click", () => activateChapter(idx));
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      activateChapter(idx);
    }
  });
});

if ("IntersectionObserver" in window && chapterCards.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const idx = Number(entry.target.getAttribute("data-chapter"));
          activateChapter(idx);
        }
      });
    },
    { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 }
  );
  chapterCards.forEach((card) => observer.observe(card));
}

/* 9. Expandable Editorial Archive Index */
const archiveTriggers = document.querySelectorAll(".archive-row__trigger");
archiveTriggers.forEach((btn) => {
  btn.addEventListener("click", () => {
    const expanded = btn.getAttribute("aria-expanded") === "true";
    const panel = document.getElementById(btn.getAttribute("aria-controls"));
    btn.setAttribute("aria-expanded", String(!expanded));
    if (panel) panel.hidden = expanded;
  });
});

/* 10. Fable 5.2 Signature Lab — SVG Vernier Type-Scale Instrument */
const vernierEl = document.getElementById("vernier-instrument");
const vernierSvg = document.getElementById("vernier-svg");
const vernierTicks = document.getElementById("vernier-ticks");
const vernierCursor = document.getElementById("vernier-cursor");
const vernierReadout = document.getElementById("vernier-readout");
const vernierName = document.getElementById("vernier-name");
const cascadeSpecimen = document.getElementById("cascade-specimen");
const cascadeFormula = document.getElementById("cascade-formula");
const ratioPresets = document.querySelectorAll("[data-ratio]");

const MIN_RATIO = 1.125;
const MAX_RATIO = 1.618;
const SCALE_LEFT = 44;
const SCALE_RIGHT = 636;

function ratioToX(r) {
  return SCALE_LEFT + ((r - MIN_RATIO) / (MAX_RATIO - MIN_RATIO)) * (SCALE_RIGHT - SCALE_LEFT);
}

function xToRatio(x) {
  const clamped = Math.max(SCALE_LEFT, Math.min(SCALE_RIGHT, x));
  return MIN_RATIO + ((clamped - SCALE_LEFT) / (SCALE_RIGHT - SCALE_LEFT)) * (MAX_RATIO - MIN_RATIO);
}

function describeRatio(r) {
  if (r < 1.18) return "(Major Second)";
  if (r < 1.29) return "(Major Third)";
  if (r < 1.37) return "(Perfect Fourth)";
  if (r < 1.48) return "(Augmented Fourth)";
  if (r < 1.56) return "(Perfect Fifth)";
  return "(Golden Ratio)";
}

// Engrave graded SVG ticks
if (vernierTicks) {
  const ns = "http://www.w3.org/2000/svg";
  for (let i = 0; i <= 50; i++) {
    const r = MIN_RATIO + (i / 50) * (MAX_RATIO - MIN_RATIO);
    const x = ratioToX(r);
    const isMajor = i % 10 === 0;
    const isMid = i % 5 === 0;
    const tick = document.createElementNS(ns, "line");
    tick.setAttribute("x1", x.toFixed(1));
    tick.setAttribute("x2", x.toFixed(1));
    tick.setAttribute("y1", isMajor ? "26" : isMid ? "38" : "48");
    tick.setAttribute("y2", "74");
    tick.setAttribute("class", isMajor ? "vernier-tick vernier-tick--major" : "vernier-tick");
    vernierTicks.appendChild(tick);

    if (isMajor) {
      const lbl = document.createElementNS(ns, "text");
      lbl.setAttribute("x", x.toFixed(1));
      lbl.setAttribute("y", "98");
      lbl.setAttribute("class", "vernier-num");
      lbl.textContent = r.toFixed(2);
      vernierTicks.appendChild(lbl);
    }
  }
}

let currentRatio = 1.25;

function setRatio(r) {
  currentRatio = Math.max(MIN_RATIO, Math.min(MAX_RATIO, r));
  const x = ratioToX(currentRatio);
  vernierCursor?.setAttribute("transform", `translate(${x.toFixed(1)}, 0)`);
  vernierEl?.setAttribute("aria-valuenow", currentRatio.toFixed(3));
  if (vernierReadout) vernierReadout.textContent = currentRatio.toFixed(3);
  if (vernierName) vernierName.textContent = describeRatio(currentRatio);
  cascadeSpecimen?.style.setProperty("--scale-ratio", currentRatio.toFixed(3));
  if (cascadeFormula) cascadeFormula.textContent = `1rem × ${currentRatio.toFixed(3)}³`;
  ratioPresets.forEach((btn) => {
    const val = Number(btn.getAttribute("data-ratio"));
    btn.setAttribute("aria-pressed", String(Math.abs(val - currentRatio) < 0.008));
  });
}

setRatio(1.25);

let draggingVernier = false;
function updateFromPointer(e) {
  if (!vernierSvg) return;
  const rect = vernierSvg.getBoundingClientRect();
  const svgX = ((e.clientX - rect.left) / rect.width) * 680;
  setRatio(xToRatio(svgX));
}

vernierEl?.addEventListener("pointerdown", (e) => {
  draggingVernier = true;
  vernierEl.setPointerCapture(e.pointerId);
  updateFromPointer(e);
});

vernierEl?.addEventListener("pointermove", (e) => {
  if (draggingVernier) updateFromPointer(e);
});

vernierEl?.addEventListener("pointerup", () => {
  draggingVernier = false;
});

vernierEl?.addEventListener("keydown", (e) => {
  const step = e.shiftKey ? 0.005 : 0.02;
  if (e.key === "ArrowRight" || e.key === "ArrowUp") {
    e.preventDefault();
    setRatio(currentRatio + step);
  } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
    e.preventDefault();
    setRatio(currentRatio - step);
  }
});

ratioPresets.forEach((btn) => {
  btn.addEventListener("click", () => setRatio(Number(btn.getAttribute("data-ratio"))));
});

/* 11. Pointer-Aware 3D Tilt (Respects prefers-reduced-motion) */
const motionReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!motionReduced) {
  document.querySelectorAll(".tilt-surface, .specimen-shell, .sticky-frame").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.setProperty("--ry", `${(px * 4).toFixed(2)}deg`);
      el.style.setProperty("--rx", `${(-py * 4).toFixed(2)}deg`);
    });
    el.addEventListener("pointerleave", () => {
      el.style.setProperty("--ry", "0deg");
      el.style.setProperty("--rx", "0deg");
    });
  });
}

/* 12. SVG feTurbulence Rubber Stamp Trigger */
const certifyBtn = document.getElementById("certify-build");
const certStampWrap = document.getElementById("cert-stamp-wrap");

certifyBtn?.addEventListener("click", () => {
  const isStamped = certStampWrap?.getAttribute("data-stamped") === "true";
  certStampWrap?.setAttribute("data-stamped", String(!isStamped));
});

/* 13. OKLCH Theme & Contrast Studio (Real OKLCH -> Relative Luminance WCAG Math) */
const studioHue = document.getElementById("studio-hue");
const studioLight = document.getElementById("studio-light");
const studioWarmth = document.getElementById("studio-warmth");
const studioHueVal = document.getElementById("studio-hue-val");
const studioLightVal = document.getElementById("studio-light-val");
const studioWarmthVal = document.getElementById("studio-warmth-val");
const studioPreview = document.getElementById("studio-preview");
const studioCssOut = document.getElementById("studio-css-out");
const studioContrastBadge = document.getElementById("studio-contrast-badge");
const studioTextBadge = document.getElementById("studio-text-badge");
const studioReset = document.getElementById("studio-reset");
const studioCopy = document.getElementById("studio-copy");
const studioCopyMsg = document.getElementById("studio-copy-msg");

function oklchToLuminance(L, C, Hdeg) {
  const h = (Hdeg * Math.PI) / 180;
  const a = C * Math.cos(h);
  const b = C * Math.sin(h);
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.2914855480 * b;
  const l = l_ * l_ * l_;
  const m = m_ * m_ * m_;
  const s = s_ * s_ * s_;
  const r = Math.max(0, Math.min(1, +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s));
  const g = Math.max(0, Math.min(1, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s));
  const bl = Math.max(0, Math.min(1, -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s));
  return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
}

function wcagRatio(lum1, lum2) {
  const hi = Math.max(lum1, lum2);
  const lo = Math.min(lum1, lum2);
  return (hi + 0.05) / (lo + 0.05);
}

function updateContrastStudio() {
  if (!studioHue || !studioLight || !studioWarmth) return;
  const h = Number(studioHue.value);
  const l = Number(studioLight.value);
  const w = Number(studioWarmth.value);
  const onAccentL = l > 0.62 ? 0.15 : 0.985;

  studioHueVal.textContent = `${h}°`;
  studioLightVal.textContent = l.toFixed(3);
  studioWarmthVal.textContent = w.toFixed(3);

  const accentStr = `oklch(${l.toFixed(3)} 0.195 ${h})`;
  const canvasStr = `oklch(0.975 ${w.toFixed(3)} 85)`;
  const onAccentStr = `oklch(${onAccentL.toFixed(3)} 0.005 85)`;

  studioPreview.style.setProperty("--studio-accent", accentStr);
  studioPreview.style.setProperty("--studio-canvas", canvasStr);
  studioPreview.style.setProperty("--studio-on-accent", onAccentStr);
  studioPreview.style.setProperty("--studio-ink", "oklch(0.185 0.012 65)");

  const ctaRatio = wcagRatio(oklchToLuminance(l, 0.195, h), oklchToLuminance(onAccentL, 0.005, 85));
  const bodyRatio = wcagRatio(oklchToLuminance(0.975, w, 85), oklchToLuminance(0.185, 0.012, 65));

  const ctaPass = ctaRatio >= 4.5;
  studioContrastBadge.textContent = `CTA Contrast: ${ctaRatio.toFixed(1)}:1 (${ctaPass ? "AA Pass" : "Below 4.5:1"})`;
  studioContrastBadge.className = `badge ${ctaPass ? "badge--ok" : "badge--warn"}`;
  studioTextBadge.textContent = `Body Ink: ${bodyRatio.toFixed(1)}:1 (${bodyRatio >= 7 ? "AAA" : "AA"})`;

  studioCssOut.textContent = `:root {\n  --surface-canvas: ${canvasStr};\n  --accent-primary: ${accentStr};\n  --ink-on-accent: ${onAccentStr};\n}`;
}

if (studioHue) {
  updateContrastStudio();
  [studioHue, studioLight, studioWarmth].forEach((el) => el.addEventListener("input", updateContrastStudio));
  studioReset?.addEventListener("click", () => {
    studioHue.value = "30";
    studioLight.value = "0.545";
    studioWarmth.value = "0.008";
    updateContrastStudio();
  });
  studioCopy?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(studioCssOut.textContent);
      studioCopyMsg.textContent = "Copied OKLCH tokens to clipboard.";
    } catch {
      studioCopyMsg.textContent = "Clipboard blocked — select and copy above.";
    }
  });
}

/* 14. Cmd+K / '/' Command Palette */
const paletteDialog = document.getElementById("cmd-palette");
const paletteInput = document.getElementById("palette-input");
const paletteList = document.getElementById("palette-list");
const openPaletteBtn = document.getElementById("open-palette");
const closePaletteBtn = document.getElementById("palette-close");

const isCaseStudy = window.location.pathname.endsWith("case-study.html");
const isPromptLab = window.location.pathname.endsWith("prompt-lab.html");
const isComponents = window.location.pathname.endsWith("components.html");
const COMMANDS = [
  { label: "Toggle Light / Dark Theme", hint: "Action", run: () => themeBtn?.click() },
  { label: "Toggle 12-Column Grid Overlay", hint: "Shortcut: G", run: () => toggleGrid() },
  ...(!isComponents ? [{ label: "Open Components & Token Gallery", hint: "Page", run: () => { window.location.href = "./components.html"; } }] : []),
  ...(!isPromptLab ? [{ label: "Open Prompt Evolution Lab", hint: "Page", run: () => { window.location.href = "./prompt-lab.html"; } }] : []),
  ...(!isCaseStudy ? [{ label: "Open Case Study & Scope Page", hint: "Page", run: () => { window.location.href = "./case-study.html"; } }] : []),
  ...(isCaseStudy || isPromptLab || isComponents ? [{ label: "Open Specimen 01 (Home)", hint: "Page", run: () => { window.location.href = "./index.html"; } }] : []),
  ...(!isCaseStudy && !isPromptLab && !isComponents ? [
    { label: "Jump to Structural Laws", hint: "#laws", run: () => { window.location.hash = "#laws"; } },
    { label: "Jump to OKLCH Contrast Studio", hint: "#contrast-studio", run: () => { window.location.hash = "#contrast-studio"; } },
    { label: "Jump to De-Slop Workbench", hint: "#workbench", run: () => { window.location.hash = "#workbench"; } },
    { label: "Jump to Awwwards Anatomy", hint: "#archive", run: () => { window.location.hash = "#archive"; } },
    { label: "Jump to Vernier Type-Scale Dial", hint: "#signature-lab", run: () => { window.location.hash = "#signature-lab"; } },
    { label: "Jump to 9-Pass Audit Checklist", hint: "#checklist", run: () => { window.location.hash = "#checklist"; } }
  ] : [])
];

let paletteIndex = 0;
let filteredCommands = COMMANDS;

function renderPalette(query = "") {
  if (!paletteList) return;
  const q = query.trim().toLowerCase();
  filteredCommands = COMMANDS.filter((c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q));
  paletteIndex = 0;

  if (!filteredCommands.length) {
    paletteList.innerHTML = `<li class="palette-empty">No matching commands.</li>`;
    return;
  }

  paletteList.replaceChildren(
    ...filteredCommands.map((cmd, idx) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "palette-item";
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", String(idx === paletteIndex));
      btn.innerHTML = `<span>${cmd.label}</span><span class="palette-item__hint">${cmd.hint}</span>`;
      btn.addEventListener("click", () => {
        paletteDialog.close();
        cmd.run();
      });
      li.appendChild(btn);
      return li;
    })
  );
}

function openPalette() {
  if (!paletteDialog) return;
  renderPalette("");
  paletteInput.value = "";
  paletteDialog.showModal();
  paletteInput.focus();
}

openPaletteBtn?.addEventListener("click", openPalette);
closePaletteBtn?.addEventListener("click", () => paletteDialog?.close());
paletteDialog?.addEventListener("click", (e) => {
  if (e.target === paletteDialog) paletteDialog.close();
});

paletteInput?.addEventListener("input", () => renderPalette(paletteInput.value));
paletteInput?.addEventListener("keydown", (e) => {
  const items = Array.from(paletteList.querySelectorAll(".palette-item"));
  if (!items.length) return;
  if (e.key === "ArrowDown") {
    e.preventDefault();
    paletteIndex = (paletteIndex + 1) % items.length;
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    paletteIndex = (paletteIndex - 1 + items.length) % items.length;
  } else if (e.key === "Enter") {
    e.preventDefault();
    paletteDialog.close();
    filteredCommands[paletteIndex]?.run();
    return;
  } else return;
  items.forEach((el, i) => el.setAttribute("aria-selected", String(i === paletteIndex)));
  items[paletteIndex]?.scrollIntoView({ block: "nearest" });
});

document.addEventListener("keydown", (e) => {
  const isCmdK = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k";
  const tag = document.activeElement?.tagName;
  const isSlash = e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA";
  if (isCmdK || isSlash) {
    e.preventDefault();
    if (paletteDialog?.open) paletteDialog.close();
    else openPalette();
  }
});

/* 15. Case Study Fixed-Scope Calculator (case-study.html) */
const scopeChecks = Array.from(document.querySelectorAll("[data-scope-days]"));
const scopeDaysEl = document.getElementById("scope-days");
const scopePriceEl = document.getElementById("scope-price");
const scopeStatusEl = document.getElementById("scope-status");

function updateScopeCalculator() {
  if (!scopeDaysEl || !scopePriceEl) return;
  let days = 5;
  let cost = 2400;
  scopeChecks.forEach((cb) => {
    if (cb.checked) {
      days += Number(cb.getAttribute("data-scope-days"));
      cost += Number(cb.getAttribute("data-scope-cost"));
    }
  });
  scopeDaysEl.textContent = `${days} Days`;
  scopePriceEl.textContent = `$${cost.toLocaleString("en-US")}`;
  if (scopeStatusEl) {
    scopeStatusEl.textContent = days > 12 ? "Extended Sprint" : "Standard Sprint";
    scopeStatusEl.className = `badge ${days > 12 ? "badge--warn" : "badge--ok"}`;
  }
}

if (scopeChecks.length) {
  updateScopeCalculator();
  scopeChecks.forEach((cb) => cb.addEventListener("change", updateScopeCalculator));
}

/* 16. Prompt Evolution Lab (prompt-lab.html) */
const plRaw = document.getElementById("pl-raw");
const plOutput = document.getElementById("pl-output");
const plStats = document.getElementById("pl-stats");
const plCopy = document.getElementById("pl-copy");
const plCopyMsg = document.getElementById("pl-copy-msg");
const plAddGuard = document.getElementById("pl-add-guard");
const plModeBtns = Array.from(document.querySelectorAll("[data-pmode]"));
const plPackChecks = Array.from(document.querySelectorAll("[data-pack]"));

const PACK_RULES = {
  tokens: "- **OKLCH Tokens Only**: Use --surface-canvas, --ink-primary, --accent-primary, --ink-blueprint; zero raw hex.",
  contrast: "- **4C Contrast & Type**: WCAG >= 4.5:1, APCA Lc >= 75, no faux-bolding, tabular-nums on live readouts.",
  static: "- **Static & Mobile Safety**: Use <script defer> + IIFE (no type=\"module\"), overflow-x: clip on main, >= 44px mobile targets.",
  craft: "- **4D SVG & Copy**: Include bespoke SVG diagrams (--diagram-*), 56ch-68ch prose measure, zero AI-slop copy."
};

const MODE_DIRECTIVES = {
  ui: "Compose existing classes from layout.css/components.css, include loading/empty/error/disabled states, and pass studio-lint.mjs.",
  wireframe: "Output a text-first wireframe (User Goal, Primary CTA, IA Hierarchy, Component Mapping, Edge Cases) and pause for approval.",
  audit: "Inspect at 1440x900 and 375x812, skip generic praise, and rank concrete issues High/Medium/Low with exact fixes."
};

let plMode = "ui";

function compilePromptLab() {
  if (!plRaw || !plOutput) return;
  const activePacks = plPackChecks.filter((cb) => cb.checked).map((cb) => PACK_RULES[cb.getAttribute("data-pack")]);
  const compiled = [
    "## Task",
    plRaw.value.trim() || "(Enter a task prompt)",
    "",
    `## Mode Directive (${plMode})`,
    MODE_DIRECTIVES[plMode],
    "",
    "## Active Guardrails",
    ...(activePacks.length ? activePacks : ["- (No guardrail packs selected)"]),
    "",
    "## Hard-Lint Gate",
    "- Pass studio-lint.mjs with 0 errors and 0 warnings."
  ].join("\n");

  plOutput.textContent = compiled;
  const estTokens = Math.ceil(compiled.length / 4);
  if (plStats) plStats.textContent = `~${estTokens} tokens · ${compiled.length} chars`;
}

if (plRaw) {
  compilePromptLab();
  plRaw.addEventListener("input", compilePromptLab);
  plPackChecks.forEach((cb) => cb.addEventListener("change", compilePromptLab));
  plModeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      plMode = btn.getAttribute("data-pmode");
      plModeBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      compilePromptLab();
    });
  });
  plCopy?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(plOutput.textContent);
      plCopyMsg.textContent = "Copied enriched prompt to clipboard.";
    } catch {
      plCopyMsg.textContent = "Clipboard blocked — copy from output box.";
    }
  });
  plAddGuard?.addEventListener("click", () => {
    plCopyMsg.textContent = 'Run CLI: node scripts/enrich-prompt.mjs --log-lesson "Title::Concrete Rule"';
  });
}

/* 17. Components Page State Matrix (components.html) */
const cstateBox = document.getElementById("cstate-box");
const cstateBtns = Array.from(document.querySelectorAll("[data-cstate]"));
const CSTATE_MAP = {
  ready: `<div class="edge-box__row"><span class="edge-box__name">Production Token Bundle</span><span class="badge badge--ok">Ready</span></div><p class="specimen-card__copy">All 41 semantic tokens verified at &gt;= 4.5:1 contrast.</p><div><button class="btn btn--primary" type="button">Deploy Tokens</button></div>`,
  loading: `<div class="edge-box__row"><span class="edge-box__name">Validating OKLCH Contrast...</span><span class="badge badge--blueprint">Running</span></div><p class="specimen-card__copy">Checking 41 tokens across Light and Dark themes.</p><div><button class="btn btn--secondary" type="button" disabled>Deploying...</button></div>`,
  empty: `<div class="edge-box__row"><span class="edge-box__name">No token overrides configured</span><span class="badge badge--warn">Empty</span></div><p class="specimen-card__copy">Add custom overrides in tokens.css or open OKLCH Studio.</p><div><a class="btn btn--secondary" href="./index.html#contrast-studio">Open OKLCH Studio</a></div>`,
  error: `<div class="edge-box__row"><span class="edge-box__name">Contrast Gate Failed (3.4:1)</span><span class="badge badge--error">Blocked</span></div><p class="specimen-card__copy">Warning badge fell below 4.5:1 AA. Lower lightness to 0.45 and retry.</p><div><button class="btn btn--primary" type="button">Retry Audit</button></div>`,
  disabled: `<div class="edge-box__row"><span class="edge-box__name">Deploy Locked (Gate Pending)</span><span class="badge badge--warn">Locked</span></div><p class="specimen-card__copy">Complete all 9 audit passes before deploying.</p><div><button class="btn btn--primary" type="button" disabled>Deploy Tokens</button></div>`
};

cstateBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.getAttribute("data-cstate");
    cstateBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    if (cstateBox && CSTATE_MAP[key]) cstateBox.innerHTML = CSTATE_MAP[key];
  });
});

/* 18. Print Proof Tear-Sheet Trigger (case-study.html) */
const printProofBtn = document.getElementById("print-proof");
printProofBtn?.addEventListener("click", () => window.print());
})();
