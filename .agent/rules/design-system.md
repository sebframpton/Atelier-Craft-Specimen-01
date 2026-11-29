# Design System & UI/UX Enforcement Rule

## 1. Tech Stack & Architecture
- **Stack**: Zero-dependency Semantic HTML5 + Modular CSS (`src/styles/tokens.css`, `src/styles/layout.css`, `src/styles/components.css`) + Deferred Vanilla JS (`src/scripts/app.js` wrapped in a `"use strict"` IIFE so pages work on both `file://` and HTTP servers).
- **No Frameworks/Bundlers**: Do not introduce Tailwind, React, or `package.json` unless explicitly requested.

## 2. Exact Design Tokens (`src/styles/tokens.css`)
All colors use **perceptually uniform `oklch()`** across Light (`[data-theme="light"]`) and Dark (`[data-theme="dark"]`) themes:
- **Surfaces (60% / 30% Neutrals)**: `--surface-canvas`, `--surface-elevated`, `--surface-sunken`, `--surface-inverse`
- **Ink**: `--ink-primary`, `--ink-secondary`, `--ink-muted`, `--ink-inverse`, `--ink-on-accent`
- **Borders**: `--border-hairline`, `--border-strong`
- **Accent (10% Focal Budget)**: `--accent-primary`, `--accent-hover`, `--accent-subtle`
- **Semantic Status**: `--status-success`, `--status-success-bg`, `--status-warning`, `--status-warning-bg`, `--status-danger`, `--status-danger-bg`
- **Typography Roles & Fluid Scale**:
  - Families: `--font-display` (*Instrument Serif*), `--font-sans` (*IBM Plex Sans*), `--font-mono` (*IBM Plex Mono*)
  - Sizes: `--text-display`, `--text-h1`, `--text-h2`, `--text-h3`, `--text-body`, `--text-small`, `--text-micro`
- **4pt / 8pt Spacing Scale**: `--space-1` (`0.25rem`) through `--space-16` (`4rem`), plus fluid `--space-24` (`clamp(4rem, 7vw, 6.5rem)`).
- **Border Radii**: `--radius-none` (`0px`), `--radius-xs` (`2px`), `--radius-sm` (`4px`), `--radius-md` (`8px`), `--radius-pill` (`999px`).
- **Motion & Layering**: `--ease-out`, `--dur-fast` (`150ms`), `--dur-base` (`240ms`), `--z-base` (`1`), `--z-sticky` (`20`), `--z-overlay` (`40`).

## 3. Reusable Layout & UI Components
Reuse existing classes from `layout.css` and `components.css` before creating new ones:
- **Layout**: `.container`, `.editorial-grid` (12-col desktop, collapses at `960px`), `.col-span-4/5/6/7/8/12`, `.band`, `.band--sunken`, `.band--compact`, `.measure-prose` (`62ch`), `.measure-narrow` (`44ch`).
- **Navigation & Controls**: `.masthead`, `.btn`, `.btn--primary`, `.btn--secondary`, `.btn--compact`, `.segmented`, `.segmented__btn`.
- **Interactive Modules**: `.sandbox`, `.specimen-shell`, `.sticky-split`, `.chapter-card`, `.archive-index`, `.tablist` / `.tab-btn`, `.checklist`, `.badge` (`.badge--ok`, `.badge--warn`, `.badge--error`), `.code-block`, `.monument-footer`.

## 4. Strict Enforcement Rules
1. **Tokens Only**: Never write hardcoded hex colors or arbitrary pixel spacing when tokens exist.
2. **Component Reuse**: Extend or compose existing classes before inventing new component CSS.
3. **Complete UI States**: Always implement `loading`, `empty`, `error`, and `disabled` states alongside the happy path, and test with long strings (`min-width: 0`, `overflow-wrap: anywhere`).
4. **Accessibility & Contrast**: Enforce WCAG 2.2 AA (`>= 4.5:1` body text, `>= 3:1` UI borders/large text), visible `:focus-visible` outlines, semantic landmarks (`<header>`, `<main>`, `<section>`, `<footer>`), and `prefers-reduced-motion: reduce` support.
5. **Studio Hard-Lint**: Keep all files passing `studio-lint.mjs` (no hex literals, no `!important`, no arbitrary z-index hacks, no unscoped all-property transitions, no AI-slop copy).

## 5. Do / Don't Anti-Patterns
- **DO** pair distinct Display, Body, and Mono font roles and constrain prose to `56ch–68ch`.
- **DO** use `<script defer src="...">` with an IIFE for static HTML compatibility.
- **DON'T** stack three identical 3-column card grids consecutively or use centered-hero AI templates.
- **DON'T** use purple-blue mesh gradients, neon blur shadows, emoji bullets, or `<script type="module">` on local static files.
