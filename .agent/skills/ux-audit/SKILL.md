---
name: ux-audit
description: Rigorous UX critique and multi-viewport browser verification skill triggered when asked for a UX review, UI audit, or interface polish.
---

# UX Critique & Browser Verification Skill

When the user asks for a UX review, audit, or UI polish:

## 1. Live Browser Inspection
1. Start a local static server for the workspace (e.g., `python -m http.server 4173` or `npx serve -l 4173 .`) as a daemon if not already running.
2. Open the page in the built-in browser (`preview_status` / `preview_navigate` to `http://127.0.0.1:4173`).
3. Inspect the rendered UI at **Desktop (`1440x900`)** and **Mobile (`375x812`)** using `preview_resize` and `preview_snapshot` (check both Light and Dark themes if applicable), then close any tab opened solely for the audit.

## 2. Five-Dimension Evaluation
Evaluate the rendered interface across:
1. **Visual Hierarchy**: Scanning flow, focal point clarity, and type scale contrast.
2. **Cognitive Load**: Density balance, choice count (Hick's Law), and `56ch–68ch` prose measure.
3. **User Control & Error Recovery**: Interactive feedback, `loading`/`empty`/`error`/`disabled` states, and undo/reset paths.
4. **Microcopy Clarity**: Concrete, human language free of AI-slop clichés or ambiguous labels.
5. **Accessibility & Design System Compliance**: WCAG AA contrast, `:focus-visible` visibility, keyboard navigation, OKLCH token adherence, and `studio-lint.mjs` pass.

## 3. Output Format (No Generic Praise)
- Skip generic compliments ("looks great", "clean layout").
- List concrete usability, visual, or compliance issues **ranked by severity (`High` / `Medium` / `Low`)**, each with:
  - **Location** (section/selector/viewport)
  - **Issue** (what fails and why it hurts the user)
  - **Specific Fix** (exact CSS/HTML/JS change)
