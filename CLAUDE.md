# Star Mountain Roasters — Claude Code Instructions

## Design System
Always read `DESIGN.md` before making any visual or UI decisions.
All font choices, colors, spacing, motion, and aesthetic direction are defined there.
Do not deviate without explicit user approval.
In QA mode, flag any code that doesn't match `DESIGN.md`.

Key reminders:
- **Body font is Instrument Sans** (not DM Sans — that was the old font)
- **Amber `#d4a574`** is the interactive accent; **Gold `#c8956c`** is decorative only
- **Dark warm-brown palette** is intentional and differentiated — do not swap for cold charcoal
- Motion must use the defined duration tokens (micro/short/medium/long) and easing curves from DESIGN.md
