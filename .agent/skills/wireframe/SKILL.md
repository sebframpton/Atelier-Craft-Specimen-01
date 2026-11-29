---
name: wireframe
description: Fast text-first wireframing workflow triggered when asked to wireframe, plan, or prototype a new screen, section, or user flow before writing frontend code.
---

# Fast Wireframing Skill

When the user asks to wireframe, plan, or prototype a new screen, section, or user flow, **do not write HTML/CSS/JS immediately**. Output a structured text wireframe first and pause for user approval.

## Required Wireframe Output Format

1. **User Goal**: One sentence stating what the user is trying to accomplish.
2. **Primary CTA**: The single most important action on the screen/flow and its label.
3. **Information Architecture & Section Hierarchy**:
   - Ordered band-by-band outline (e.g., `Band 1: Masthead`, `Band 2: 7/5 Asymmetric Split`, `Band 3: Interactive Index`) showing density alternation and `12-column` grid spans.
4. **Component Mapping (from `.agent/rules/design-system.md`)**:
   - Map each UI element to existing classes (`.btn--primary`, `.sandbox`, `.segmented`, `.archive-index`, `.badge--warn`, etc.) and list any new token/class additions needed.
5. **Edge Cases & States**:
   - Explicitly specify `loading`, `empty`, `error`, `disabled`, and long-string (`38+ chars`) behavior.

## Gate Rule
- End your response by asking the user to approve or adjust the wireframe before writing any frontend code.
