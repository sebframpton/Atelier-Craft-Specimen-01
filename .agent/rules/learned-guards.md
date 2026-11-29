# Learned Prompt Guardrails

Auto-captured from audits and resolved defects:

- **File Protocol CORS**: Use <script defer> with an IIFE, never type=module, for local static HTML
- **APCA & Footer Parity**: Keep --status-warning >= 4.5:1 and .monument-footer dark in both themes
- **Session Cadence & Token Budget**: Always end with 2-3 concrete next steps to check with the user, and warn when conversation context/tokens are running low (suggesting /compact).
