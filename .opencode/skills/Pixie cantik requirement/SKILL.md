---
name: pixie-cantik-requirement
description: Source of truth for the Pixie Cantik salon landing page prototype. Use when building, changing, or reviewing anything in this project — read the six reference documents first. Covers requirements, design system, wireframes, UI/UX, technical blueprint, and all copy/content data.
---

# Pixie Cantik requirement

This skill makes the project documents discoverable as an OpenCode skill.
Read the references before making any change; they are authoritative and
must not be overridden by general framework examples.

## Reference documents (read in this order)

1. `01-pixie-cantik-project-requirements.md` — scope, FR/NFR, language rules, phone validation.
2. `02-pixie-cantik-design-system.md` — colour tokens, typography, spacing, sample-content markers.
3. `03-pixie-cantik-wireframe.md` — section order and responsive layouts.
4. `04-pixie-cantik-ui-ux-specification.md` — interaction, focus, and accessibility behaviour.
5. `05-pixie-cantik-technical-specification.md` — stack, structure, validation rules, test matrix.
6. `06-pixie-cantik-content-copy.md` — the only source of copy and content data.

## Non-negotiable rules

- All copy and content data come from `06`; do not invent new strings.
- English for brand/marketing; Indonesian for functional text; set `lang` attributes accordingly.
- Every unverified claim, price, testimonial, and stock photo must carry its marker from `02 §9`; in this demo build that is satisfied by the single footer demo notice. Section-level sample-content markers were removed at the user's request.
- The Contact link is currently enabled for launch prep (data flags in `navigation.js`); the section itself still contains neutral text only — no address, phone, map, or social links.
- Booking is frontend-only: no network request, no persistence, never claim a confirmed appointment.
- Phone validation rules are canonical in `01 §9`; do not diverge.

## Current implementation

See `README.md` for scripts and `ASSETS.md` for the image register. Images in
`public/images/` are locally hosted Pexels stock photos used as illustrations;
re-check their license terms before any public launch.
